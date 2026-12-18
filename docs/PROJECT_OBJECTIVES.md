# VyaparAI — Project Objectives

**Team:** The Build Trio (Arihant Jain, Vaibhav, Eshu Ram)  
**Status:** Proposed prototype scope; requirements will be validated with a shopkeeper.

## 1. Problem Statement

Small retailers and wholesalers can face difficulties maintaining accurate stock records, tracking sales, identifying fast- and slow-selling products and deciding when to reorder. Manual or disconnected workflows can lead to avoidable stockouts, excess stock and time spent compiling reports.

## 2. Proposed Solution

Develop an accessible web-based prototype that consolidates inventory and sales information, calculates key business metrics, highlights low stock and uses historical sales to estimate future demand. Demonstrate the solution with synthetic data and gather feedback before using any real business information.

## 3. Primary Objective

Deliver a working, independently contributed and tested inventory and sales management prototype with a basic demand forecasting feature.

## 4. Specific Objectives and Acceptance Criteria

| Objective | Demonstration / acceptance criterion | Owner |
|---|---|---|
| Centralized product inventory | Add, list, update and delete sample products; reject invalid quantities and prices. | Eshu |
| Sales transactions | Record a valid sale, retain a sale record, reduce available stock and reject sales exceeding stock. | Arihant and Eshu |
| Usable dashboard | Show product count, revenue and low-stock counts that match stored records. Navigation connects modules. | Vaibhav |
| Stock alerts | Mark products at or below their configured reorder level; update alert after stock changes. | Eshu and Vaibhav |
| Sales analytics | Calculate daily/weekly totals and product-wise sales from a shared dataset; compare results with hand-calculated examples. | Arihant |
| Demand forecasting | Run a moving-average baseline on chronological synthetic sales data; hold out later observations and report MAE (mean absolute error), sample size and limitations. | Arihant |
| Restock recommendations | Show a suggested quantity based on estimated demand and available stock, with lead time and buffer assumptions explained. | Arihant, Eshu and Vaibhav |
| Data persistence | Keep records after page refresh in the prototype; confirm dashboard and analytics read the same data format. | All members |
| Collaboration and quality | Each member submits documented changes through their branch and demonstrates their contribution; test the integrated workflows. | All members |

## 5. Scope

### In scope (initial MVP)

- Static login screen (visual prototype only), navigation and responsive dashboard.
- Inventory CRUD and sales recording using agreed data fields.
- Browser persistence for a single-device demonstration.
- Basic sales analytics, low-stock alerts, forecasting experiment and restock suggestions.
- GitHub Issues, descriptive commits, pull requests and shared documentation.

### Optional if the core MVP is stable

- Express REST APIs and MongoDB integration.
- Python forecasting API rather than importing forecast JSON.
- Public demonstration deployment using synthetic data.

### Out of scope for the initial prototype

- Production authentication, permissions and multi-store tenancy.
- Payment processing and production GST/invoice compliance.
- Automated invoice extraction, Hindi voice assistant and AI-generated reports.
- Guaranteed forecasting accuracy or guaranteed reduction in stockouts.

## 6. Initial Data Contract

Product: productId, name, category, unitPrice, stockQuantity, reorderLevel.

Sale: saleId, productId, date (ISO YYYY-MM-DD), quantity, unitPrice.

Revenue for a sale is quantity × unitPrice. Store the unit price at the time of sale. Use nonnegative integer stock quantities and positive sale quantities. Use unique product and sale IDs. Agree on whether a product with existing sales can be deleted; an inactive flag is preferred for preserving historical reports.

Use date-ordered historical sales for forecasts. Do not include future observations in model training or baseline calculations. The demonstration dataset is synthetic, not actual business evidence.

## 7. Development Roadmap

- Phase 1 — Foundation: Requirements, shared structure, mockups and UI.
- Phase 2 — Core functionality: Product CRUD, sales flows, persistence, alerts and integration.
- Phase 3 — Analytics and integration: Analytics, forecasting, restocking logic and optional backend.
- Phase 4 — Testing and deployment: System testing, repairs, README update and final demo.

## 8. Expected Outcome

A small-business user should be able to add a sample product, record a sale, see the stock decrease, observe updated dashboard totals and review stock alerts and a basic demand forecast. The team should demonstrate all completed functionality and clearly distinguish forecasts, mocked features and optional features that were not implemented.

## 9. Validation and Constraints

- Use synthetic or explicitly authorized anonymized records, never private raw business data in the public repository.
- Obtain shopkeeper feedback on the usability and usefulness of features.
- Test invalid quantities, out-of-stock sales, thresholds, empty data and persistence.
- Report forecast MAE in units of demand on held-out dates; do not extrapolate synthetic performance to real businesses.
- The development plan prioritizes a reliable core prototype; extend backend and forecasting capabilities as the project matures.
