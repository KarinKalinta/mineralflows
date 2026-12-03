# Rebuild on another PC

## Prerequisites

Install Git, Node.js 24 with npm, and Python 3.12. Copy
`GMIS-development.bundle` to the other PC and clone it. No local caches or
database are required to build the baseline site.
After startup, open `?workspace=materials&material=gold` to inspect the new
Materials workspace. The Map tab returns to the preserved MineralFlows map.

```bash
git clone -b feat/gmis-copper-integration GMIS-development.bundle GMIS
cd GMIS
npm ci
npm run typecheck
npm run lint
npm test
npm run build
python -m venv .venv
.venv/Scripts/python -m pip install -r etl/requirements.txt
.venv/Scripts/python -m pip install comtradeapicall==1.4.0
.venv/Scripts/python -m unittest etl.gmis.test_gmis
.venv/Scripts/python etl/pipeline.py --offline --no-manual --dry-run
```

On Linux/macOS use `.venv/bin/python`. The bundle includes repository history
and this development branch. The untracked `etl/gmis/data/` database is optional
and intentionally excluded. To preserve its local sample and revision history,
copy that directory separately; it is not needed for a fresh synchronization.

## Sample local retrieval

```bash
.venv/Scripts/python -m etl.gmis.sync --material copper --period 2023 --reporter 152 --partner 156 --hs-code 740311 --flow X
```

Replace `copper` with `gold`, `silver`, `steel`, `brass`, `titanium`, or
`aluminum`. Omit `--hs-code` to retrieve every starter code for that material.
The reporter and partner remain required numeric UN area codes, and each
command retrieves only that scoped partition. The HS 2022 registry rejects
periods before 2022. See [MATERIAL_SCOPE.md](MATERIAL_SCOPE.md).

The keyless public preview works only for a query with at most 500 rows. Set
`COMTRADE_KEY` in the environment to use the keyed data endpoint; never put it
in source, a `.env` committed to Git, or frontend assets. The command saves
original rows and sync history in ignored `etl/gmis/data/trade.sqlite`.
Review the current UN Comtrade access and usage terms before operating a
scheduled retrieval or publishing derived data.
