# ReturnOS

**ReturnOS is a D2C returns intelligence concept that turns SKU-level return patterns into evidence-backed catalog improvement recommendations.**

It connects return-reason signals to possible product-page or specification gaps, gives teams a transparent evidence panel, and keeps human review in the loop before an intervention is recorded.

> **Project status:** Early-stage portfolio MVP. The interface currently uses synthetic demonstration data. It is not connected to a merchant store, production returns system, or live customer data.

## Product hypothesis

Some avoidable returns may be associated with gaps between what a product listing communicates and what customers expect. ReturnOS explores whether structured return reasons, at SKU and variant level, can help catalog teams identify where to investigate and what content to review.

This is a hypothesis to validate, not a proven causal relationship or a claim that catalog changes will necessarily reduce returns.

## Current prototype

- Executive overview with return-rate trends and priority signals
- SKU intelligence table with search and category filtering
- Evidence panel with reason mix, interpretation, confidence, and suggested next step
- Action centre with review status changes
- Intervention log to distinguish proposed work from verified outcomes
- CSV import workspace with basic validation and a downloadable template

## Run locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## CSV format

The starter importer accepts these columns:

```csv
sku,name,category,units,returned
TEE-001,Classic Crew Tee,Apparel,500,62
```

The current importer validates required columns and numeric counts. It does not yet map return reasons, variants, order IDs, refunds, or timestamps. Imported rows are held in browser memory and are not persisted.

## Important limitations

- All seeded records and trends are synthetic.
- Estimated exposure uses an illustrative per-return cost assumption and should not be interpreted as merchant financial data.
- Reason labels are descriptive signals, not verified root causes.
- The prototype has no authentication, tenant isolation, backend, database, audit log, or durable storage.
- No causal impact or reduction in returns has been demonstrated.
- CSV ingestion is a front-end prototype, not a production data pipeline.

## Planned next steps

1. Define canonical order, return, SKU, variant, and reason schemas.
2. Add robust CSV mapping, validation, deduplication, and import history.
3. Persist records in a backend with tenant-aware access controls.
4. Build reason-normalisation and SKU/variant aggregation.
5. Add recommendation evidence and human approval audit trails.
6. Evaluate interventions with pre/post cohorts and appropriate caveats.

## Product documentation

The product brief, PRD, discovery notes, prioritised roadmap, metrics specification, validation plan, and delivery backlog are maintained in the ReturnOS Confluence space.

## License

Not yet specified.