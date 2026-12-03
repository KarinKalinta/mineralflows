# Methodology

The prototype stores original bilateral trade observations. It does not sum
imports with corresponding exports, combine ore with refined copper, infer
metal content from gross weight, or calculate consumption. The public map still
uses the baseline TiCM method described in its README and `etl/README.md`.

Future apparent consumption may be computed only when production, imports,
exports and inventory change cover the same geography, period, stage and metal
content basis. When inventory change is missing, label `P + I − E` as
**unadjusted apparent consumption**. A missing essential input yields no result.

The initial registry identifies two copper codes for ingestion, with stage and
quantity basis. Its entries are marked provisional until the HS revision,
validity period and code definitions have been checked against the official
classification tables. No copper content factor is assumed.
