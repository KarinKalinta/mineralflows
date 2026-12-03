# Data quality

The GMIS connector rejects a response when the API count exceeds its access
limit or differs from the retrieved row count. It validates period, frequency,
numeric area codes, one six-digit HS code and flow direction. A failed request
is logged. An unchanged repeat inserts no new observation; a changed response
is retained as a revision.

No accuracy percentage is assigned. The current store has no mirror-flow
reconciliation, country-code reference validation, publication-date lookup,
coverage score or anomaly review. A single retrieved partition is never
described as worldwide coverage or consumption.
