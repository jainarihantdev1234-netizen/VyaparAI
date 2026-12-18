# VyaparAI — Business and Software Requirements

**Team:** The Build Trio — Arihant Jain, Vaibhav, Eshu Ram  
**Status:** Initial interview completed — requirements proposed for team review  
**Owner:** Arihant Jain (requirements coordination and analytics)

This document records findings from an interview with one medical shopkeeper and translates them into proposed software requirements. The findings are reported by the interviewee; the priorities and solutions are proposed by the project team and have not yet been validated with the shopkeeper.

## 1. Purpose

Develop a web-based inventory and sales management prototype for small businesses in India. The system will record products and sales, provide stock alerts, summarize business performance and estimate demand from historical sales.

## 2. Target Users

- Retail shopkeepers
- Wholesalers
- Small business owners

## 3. Shopkeeper Interview — Initial Findings

### Business profile

- Interviewee: Shopkeeper A (anonymous)
- Business type: Medical shop
- Interview date and inventory size: Not recorded
- Current record-keeping method: Manual estimates and notebook-based sales records
- Preferred language: English
- Preferred device: Not answered

### Interview findings

| Question | Reported answer (paraphrased) |
|---|---|
| How do you manage inventory? | Manually, largely by guessing. |
| How do you record daily sales? | In a notebook. |
| How do you identify low stock? | By checking stock approximately once a week. |
| How do you decide purchase quantities? | Based on the money available for purchasing. |
| What problems do you face in stock management? | Cannot reliably establish how much stock is available. |
| How does seasonal demand affect sales? | Seasonality affects sales directly and products run out easily. |
| Which reports do you need? | Sales and purchase reports. |
| What historical sales data is available? | No historical sales dataset was reported as available. Whether past notebook entries can be digitized remains unknown. |
| Which device and language do you prefer? | English; device not specified. |
| What is your most important software requirement? | Not answered. |

### Current business workflow

The shopkeeper estimates available inventory manually, records sales in a notebook, checks stock weekly and decides purchase quantities according to available money. Seasonal demand can cause products to run out. Sales and purchase reports are desired. The procedure for recording incoming purchases, returns, damaged goods and expired stock has not yet been established.

## 4. Confirmed Problems and Proposed Requirement Changes

The following priorities are the author's proposed MVP priorities, not a ranking stated by the shopkeeper.

| ID | Confirmed problem or need | Reported evidence | Proposed improvement | Priority | Related requirement |
|---|---|---|---|---|---|
| P-01 | Unreliable stock quantities | Inventory is estimated manually; exact stock cannot be established. | Opening stock count, digital stock ledger, purchases/sales updates and stock reconciliation. | Must have | FR-01, FR-02, FR-10, FR-12 |
| P-02 | Manual sales records | Daily sales are written in a notebook. | Digital sales entry and transaction history. | Must have | FR-02, FR-05 |
| P-03 | Delayed shortage detection | Stock is checked weekly. | Configurable low-stock alerts displayed after stock changes. | Must have | FR-04 |
| P-04 | Purchasing constrained by available money | Quantities depend on available funds. | Display purchase cost and budget-aware suggested quantities with explicit assumptions. | Should have | FR-07, FR-10 |
| P-05 | Stockouts during seasonal demand | Seasonal changes affect sales and stock availability. | Collect dated transactions and stockout information; investigate seasonality when enough data exist. | Should have | FR-06, FR-07 |
| P-06 | Need for sales and purchase reports | Both reports were explicitly requested. | Date-filtered sales and purchase totals and transaction histories. | Must have | FR-05, FR-11 |
| P-07 | No available historical dataset | Interviewee reported no historical data available. | Start collecting digital records; test forecast using clearly labeled synthetic data first. | Must have for data capture; Should have for forecast demo | FR-02, FR-06, FR-10 |
| P-08 | English interface preference | English was specified. | Use clear English labels in the interface. | Must have | FR-09 |

Priority definitions: Must have = core prototype; Should have = valuable extension if feasible; Could have = lower priority; Future = outside initial scope.

## 5. Proposed Functional Requirements

These are proposed software requirements derived from the interview and original objectives. They are not yet implemented or approved by the shopkeeper.

| ID | Requirement | Acceptance criterion | Proposed owner |
|---|---|---|---|
| FR-01 | Inventory management | Add, view, edit and deactivate sample products; enter opening stock based on a count; reject invalid inputs. | Eshu |
| FR-02 | Sales recording | Record a valid sale and reduce stock; prevent sales above available quantity. | Arihant and Eshu |
| FR-03 | Dashboard | Display current sales revenue, product count and low-stock count from shared records. | Vaibhav |
| FR-04 | Low-stock alerts | Flag stock at or below a configurable reorder level; update after stock changes. | Eshu and Vaibhav |
| FR-05 | Sales analytics | Calculate revenue, units sold, daily/weekly totals and best-selling products. | Arihant |
| FR-06 | Demand forecasting | Estimate product demand using a moving-average baseline and evaluate on later held-out dates when data permits. Report error and limitations. | Arihant |
| FR-07 | Restock suggestions | Show a nonnegative suggested quantity based on forecast demand, available stock, lead time and buffer assumptions; optionally use a shopkeeper-entered budget and purchase cost so suggestions do not exceed that budget. | All members |
| FR-08 | Data persistence | Preserve prototype records after a page refresh and use the same data across pages. | All members |
| FR-09 | Navigation and login mockup | Connect dashboard, inventory, sales, purchases and analytics pages; provide clear English labels and distinguish the login UI from actual authentication. | Vaibhav |
| FR-10 | Purchase recording | Record product, date, purchase quantity and unit purchase cost; increase stock after a valid receipt; reject invalid quantities and costs. | Eshu |
| FR-11 | Purchase reporting | Display purchase history and total expenditure for a selected date range, calculated from purchase quantity × unit cost. | Arihant (report logic), Vaibhav (UI), Eshu (data) |
| FR-12 | Stock reconciliation | Allow counted stock to be compared with recorded stock; record adjustments with a date and reason rather than silently changing counts. | Eshu |

## 6. Initial Data Requirements

Agree on this shared data contract before implementing separate modules.

### Product

- productId: unique identifier
- name: product name
- category: product category
- unitPrice: selling price per unit
- unitOfMeasure: agreed selling unit, e.g. strip, pack, bottle or piece
- purchaseUnitCost: most recent unit purchase cost (optional for budget suggestions)
- stockQuantity: available stock
- reorderLevel: threshold for alerting

### Sale

- saleId: unique transaction-line identifier
- productId: associated product
- date: ISO format YYYY-MM-DD
- quantity: quantity sold
- unitPrice: actual selling price at time of sale

### Purchase

- purchaseId: unique purchase-line identifier
- productId: associated product
- date: ISO format YYYY-MM-DD
- quantity: quantity received
- unitCost: actual purchase cost per unit

### Stock adjustment

- adjustmentId, productId, date, signed quantity change, reason

Recorded stock = opening stock + received purchases − sales + signed adjustments. Accuracy still depends on correct entry and physical reconciliation. Prevent negative stock. Confirm handling of returns, damaged and expired stock before expanding the core workflows.

Revenue = quantity × unitPrice. Store the actual selling price at the time of the sale.
Confirm units of measurement and packaging conversions (e.g. tablets per strip), rounding and whether fractional quantities or returns are needed. The initial contract assumes whole-unit quantities; update it across modules if the interview identifies a fractional-unit use case.

### Example synthetic sales data (not interview evidence)

| saleId | productId | date | quantity | unitPrice |
|---|---|---|---:|---:|
| S001 | P001 | 2026-12-14 | 20 | 60 |
| S002 | P001 | 2026-12-15 | 25 | 60 |

Historical demand analysis needs chronological data; distinguish actual zero-sales days from missing records and account for stockouts when interpreting demand.

## 7. Non-Functional Requirements

- Simple, consistent and responsive English interface.
- Clear validation and useful error messages.
- Prevent negative stock and invalid sale quantities.
- Use synthetic data for public demos and testing.
- Document assumptions and forecast uncertainty.
- No actual credentials, customer details, private invoices or sensitive sales records in GitHub.

## 8. MVP Scope and Future Enhancements

Initial prototype: inventory, purchases, sales, dashboard, sales/purchase reports, stock alerts and browser persistence. Basic forecasting and budget-aware restocking are proposed extensions, with synthetic data used for demonstration until adequate real data are available.

Medical-shop-specific follow-up (not confirmed by interview): ask whether batch/lot numbers, expiry dates, package sizes, supplier records and expired-stock handling are needed. These may be important for medical inventory, but their precise implementation is subject to validation. This prototype is a business inventory tool, not a clinical or prescription system.

Optional extension: Express REST APIs, MongoDB, Python forecasting service and deployment if the core prototype is stable.

Future enhancements: secure authentication, multi-store support, invoice OCR, Hindi voice assistant and AI-generated reports.

## 9. Interview Summary and Next Actions

- Most significant observed problem: unreliable stock visibility, based on the author's assessment; the interviewee did not select a single top priority.
- Explicitly requested reports: sales and purchase reports.
- Proposed first implementation priorities: inventory ledger, purchasing and sales records, low-stock alerts and reports.
- Available data: notebook sales records; no historical dataset reported. Ask whether past notebook records can be digitized with permission.
- Constraints: available purchasing funds, English preference and unknown device preference.
- Scope changes: add purchase records, purchase reports and stock reconciliation; explore budget-aware suggestions.
- Follow-up: confirm preferred device, priority feature, stock units, purchase costs, supplier details, delivery lead times, expiry/batch tracking, returns, and whether stockout dates can be recorded.
- Forecast evaluation: use synthetic records initially; real forecasting quality cannot yet be established.
- Team decision: proposed scope and priorities await review by Arihant, Vaibhav and Eshu.
- Prototype feedback: not yet collected.

## 10. Approval and Collaboration

- [x] Complete the initial shopkeeper interview and record anonymized findings.
- [ ] Review proposed priorities with the shopkeeper and team; record follow-up answers.
- [ ] Agree on shared data fields and navigation with Vaibhav and Eshu.
- [ ] Create/update relevant GitHub Issues and review scope through a pull request.

See [Project Objectives](PROJECT_OBJECTIVES.md) for the broader project goals.
