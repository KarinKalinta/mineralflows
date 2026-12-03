# Data sources and rights

| Source | Role | Verified status | Rights note |
| --- | --- | --- | --- |
| [UN Comtrade](https://comtrade.un.org/en/api-docs) | Original bilateral trade rows | Public sample endpoint and `comtradeapicall` 1.4.0 exercised with 2023 Chile→China HS 740311 export | [Usage agreement](https://comtrade.un.org/en/license-agreement) restricts copying, automated download and redistribution absent permission; review before public data publication |
| [MineralFlows](https://github.com/cjt3-alt/mineralflows) | Frontend, ETL, existing datasets | Local tests and build run | README and package metadata say MIT code; source data has separate rights; no standalone LICENSE file in this checkout |
| [comtradeapicall](https://github.com/uncomtrade/comtradeapicall) | Python API wrapper | 1.4.0 installed and exercised | MIT license |
| USGS, IEA, World Bank, ICMM, ADB-WTO TiCM | Existing MineralFlows sources | Existing adapters and committed output inspected; not independently reverified in this phase | See baseline README and `public/data/meta.json` for source-specific credits |

The sample API result is stored only in ignored `etl/gmis/data/trade.sqlite`.
It is not included in the repository or website.
