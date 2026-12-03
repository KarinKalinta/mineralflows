"""Run a bounded Comtrade synchronization: python -m etl.gmis.sync ..."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from .connector import Query, fetch
from .store import log_failure, open_store, save

ROOT = Path(__file__).resolve().parent


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--period", required=True)
    parser.add_argument("--reporter", required=True, help="UN numeric area code")
    parser.add_argument("--partner", required=True, help="UN numeric area code")
    parser.add_argument("--hs-code", required=True)
    parser.add_argument("--flow", choices=["M", "X"], required=True)
    parser.add_argument("--frequency", choices=["A", "M"], default="A")
    parser.add_argument("--database", type=Path, default=ROOT / "data" / "trade.sqlite")
    args = parser.parse_args()
    registry = json.loads((ROOT / "registry.json").read_text(encoding="utf-8"))
    if args.hs_code not in {entry["hs_code"] for entry in registry["entries"]}:
        parser.error("HS code is not in the GMIS registry")
    query = Query(args.period, args.reporter, args.partner, args.hs_code, args.flow, args.frequency)
    db = open_store(args.database)
    try:
        rows = fetch(query)
        added = save(db, query, rows)
        print(f"Retrieved {len(rows)} rows; stored {added} new revisions in {args.database}")
    except Exception as error:
        log_failure(db, query, error)
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()
