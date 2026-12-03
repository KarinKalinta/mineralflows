"""Focused tests for partition completeness and revision safety."""

from __future__ import annotations

import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import pandas as pd

from .connector import Query, fetch
from .store import open_store, save


class GmisTests(unittest.TestCase):
    def setUp(self):
        self.query = Query("2023", "152", "156", "740311", "X")

    def test_rejects_incomplete_preview(self):
        with (
            patch(
                "comtradeapicall.previewCountFinalData", return_value=pd.DataFrame([{"count": 501}])
            ),
            self.assertRaisesRegex(ValueError, "above API cap"),
        ):
            fetch(self.query, pause=0)

    def test_rejects_count_mismatch(self):
        with (
            patch(
                "comtradeapicall.previewCountFinalData", return_value=pd.DataFrame([{"count": 2}])
            ),
            patch(
                "comtradeapicall.previewFinalData", return_value=pd.DataFrame([{"period": "2023"}])
            ),
            self.assertRaisesRegex(ValueError, "truncated"),
        ):
            fetch(self.query, pause=0)

    def test_revisions_are_preserved_and_retries_idempotent(self):
        row = {
            "period": "2023",
            "reporterCode": 152,
            "partnerCode": 156,
            "flowCode": "X",
            "classificationCode": "H6",
            "cmdCode": "740311",
            "primaryValue": 100,
            "isNetWgtEstimated": False,
        }
        with tempfile.TemporaryDirectory() as directory:
            db = open_store(Path(directory) / "trade.sqlite")
            self.assertEqual(save(db, self.query, [row]), 1)
            self.assertEqual(save(db, self.query, [row]), 0)
            revised = {**row, "primaryValue": 110}
            self.assertEqual(save(db, self.query, [revised]), 1)
            self.assertEqual(db.execute("SELECT count(*) FROM observations").fetchone()[0], 2)
            self.assertEqual(db.execute("SELECT count(*) FROM sync_log").fetchone()[0], 3)
            db.close()

    def test_month_validation(self):
        with self.assertRaisesRegex(ValueError, "invalid month"):
            Query("202313", "152", "156", "740311", "X", "M").validate()


if __name__ == "__main__":
    unittest.main()
