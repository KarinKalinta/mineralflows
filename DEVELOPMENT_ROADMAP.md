# Development roadmap

## Phase 0 — audit: in progress

Both repositories, source adapters, dependencies, API documentation and source
terms have been inspected. Baseline Python tests, frontend tests, static build
and offline ETL dry run were exercised. A clean `npm ci` and interactive browser
inspection remain to be run on the target PC. The local Vite server returned HTTP 200.

## Phase 1 — copper: in progress

The Comtrade sample connector, completeness checks, registry starter and local
revision store work. Next: official HS revision verification, systematic
partner/reporter partitioning, country normalization, mirror comparison,
rights-cleared derived map export, and guarded integration with TiCM precedence.

## Later phases

Daily incremental scheduling and freshness metadata; silver and gold registry
entries; compatible production and apparent consumption; integrity dashboard;
deployment and alerts. Each depends on complete partitions and validated
source rights, not merely successful sample retrieval.
