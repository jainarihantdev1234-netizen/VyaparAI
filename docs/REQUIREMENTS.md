
# VyaparAI — Business and Software Requirements

## 1. Introduction

VyaparAI is an AI-assisted business management platform designed for local shopkeepers, wholesalers, and small businesses in India.

The system aims to integrate sales billing, purchase management, inventory tracking, business analytics, and demand forecasting within a unified application.

This document defines the identified business problems, proposed solutions, functional requirements, non-functional requirements, business rules, and integration requirements.

## 2. Target Users

### Primary Users

- Local shopkeepers.
- Medical store owners.
- Small retail businesses.
- Wholesalers.

### Initial Target Business

The initial requirements are based on an interview conducted with a medical shopkeeper.

The project will initially use a medical shop scenario for development, testing, and demonstration.

## 3. Business Requirement Gathering

### Shopkeeper Interview Findings

| Question | Actual Response |
|---|---|
| Business type | Medical shop |
| How is inventory managed? | Manually and through estimation |
| How are daily sales recorded? | Using a notebook |
| How is low stock identified? | Through weekly stock checking |
| How are purchase quantities decided? | Based on available money |
| What is the main stock management problem? | Difficulty determining the exact available stock |
| How does seasonal demand affect sales? | Increased demand causes products to run out of stock easily |
| Which business reports are required? | Sales and purchase reports |
| Is historical digital sales data available? | No |
| Preferred device | Not specified |
| Preferred language | English |
| Most important software requirement | Not answered |

### Interview Status

The initial shopkeeper interview has been completed.

Additional interviews and follow-up questions will be conducted to validate billing requirements, purchase workflows, expiry management, device preferences, and user expectations.

## 4. Confirmed Business Problems

The following problems were identified from the interview:

### BP-01: Manual Inventory Management

The shopkeeper manages inventory manually and relies on estimation.

This makes it difficult to maintain an accurate record of available stock.

### BP-02: Manual Sales Recording

Daily sales are recorded using notebooks.

This makes historical sales analysis difficult and time-consuming.

### BP-03: Delayed Stock Monitoring

Low stock is generally identified through weekly stock verification.

This can result in products becoming unavailable before a shortage is detected.

### BP-04: Budget-Based Purchasing

Purchase quantities are determined primarily by the available purchasing budget.

There is no structured demand-based purchasing mechanism.

### BP-05: Seasonal Stock Shortages

Seasonal variations directly affect product demand.

Products may become unavailable when demand increases unexpectedly.

### BP-06: Lack of Digital Reports

The shopkeeper requires sales and purchase reports but currently lacks an integrated digital reporting system.

### BP-07: Absence of Historical Digital Sales Data

Historical digital sales records are unavailable.

Synthetic data is therefore required for initial development, testing, and forecasting experiments.

## 5. Additional Identified Product Risks

### PR-01: Separate Billing and Inventory Applications

If VyaparAI does not provide an integrated billing system, the shopkeeper may use another application to generate customer bills.

The shopkeeper would then need to manually update sales and inventory information in VyaparAI.

This could result in:

- Duplicate data entry.
- Increased manual effort.
- Missing sales records.
- Inaccurate inventory information.
- Incomplete historical sales data.
- Unreliable demand forecasts.
- Reduced user trust.
- Reduced product adoption.

### Proposed Solution

Integrate billing, purchases, inventory management, and analytics within a single application.

Every successfully recorded sale will automatically reduce inventory.

Every successfully recorded purchase will automatically increase inventory.

The resulting transaction records will be used for business analytics and forecasting.

### Validation Status

This requirement was identified during product planning.

It is a proposed core requirement and has not yet been explicitly confirmed through the initial shopkeeper interview.

### PR-02: Insufficient Historical Data

The initial forecasting model uses a small synthetic dataset.

This limits the ability to evaluate seasonal patterns and establish real-world prediction accuracy.

The system must gradually collect consistent sales data and evaluate forecasting methods using historical observations.

## 6. Proposed Business Solutions

| Problem | Proposed Solution | Priority |
|---|---|---|
| Manual inventory management | Digital product and inventory management | Critical |
| Manual sales recording | Integrated digital billing | Critical |
| Delayed stock monitoring | Automatic low-stock alerts | High |
| Separate billing and inventory workflows | Automatic transaction-based stock updates | Critical |
| Budget-based purchasing | Budget-aware restocking recommendations | High |
| Seasonal stock shortages | Demand forecasting | High |
| Lack of reports | Automated sales and purchase reports | High |
| Lack of historical digital data | Continuous transaction recording | Critical |
| Inconsistent product information | Standardized product IDs | Critical |
| Expired or damaged stock | Expiry tracking and stock adjustments | High |

## 7. Functional Requirements

### 7.1 User Authentication

| ID | Requirement | Priority |
|---|---|---|
| AUTH-01 | Allow users to log in using valid credentials | High |
| AUTH-02 | Validate authentication credentials | High |
| AUTH-03 | Allow users to log out securely | High |
| AUTH-04 | Restrict unauthorized access to business data | High |
| AUTH-05 | Support secure password handling | High |

### 7.2 Sales Billing

| ID | Requirement | Priority |
|---|---|---|
| BILL-01 | Create a new sales transaction | Critical |
| BILL-02 | Search and select available products | Critical |
| BILL-03 | Add multiple products to a single bill | Critical |
| BILL-04 | Enter the quantity of each product | Critical |
| BILL-05 | Retrieve or validate the selling price | Critical |
| BILL-06 | Calculate the total bill amount | Critical |
| BILL-07 | Validate available inventory before confirming sales | Critical |
| BILL-08 | Generate a unique invoice identifier | High |
| BILL-09 | Save completed sales transactions | Critical |
| BILL-10 | Automatically deduct stock after a confirmed sale | Critical |
| BILL-11 | Generate a printable sales receipt | High |
| BILL-12 | Display previous sales invoices | High |
| BILL-13 | Support controlled sales returns and cancellations | High |
| BILL-14 | Prevent duplicate transaction processing | Critical |

### 7.3 Supplier Management

| ID | Requirement | Priority |
|---|---|---|
| SUP-01 | Add supplier information | High |
| SUP-02 | View and search registered suppliers | High |
| SUP-03 | Edit supplier information | Medium |
| SUP-04 | Link purchase transactions to suppliers | High |
| SUP-05 | Maintain supplier purchase history | High |

### 7.4 Purchase Management

| ID | Requirement | Priority |
|---|---|---|
| PUR-01 | Record new purchase transactions | Critical |
| PUR-02 | Select or register the supplier | High |
| PUR-03 | Record purchased products and quantities | Critical |
| PUR-04 | Record purchase cost prices | Critical |
| PUR-05 | Calculate total purchase cost | High |
| PUR-06 | Record supplier invoice reference | High |
| PUR-07 | Record batch numbers when applicable | High |
| PUR-08 | Record expiry dates when applicable | High |
| PUR-09 | Automatically increase stock after a confirmed purchase | Critical |
| PUR-10 | Maintain purchase transaction history | High |
| PUR-11 | Support supplier returns and corrections | High |
| PUR-12 | Prevent duplicate purchase processing | Critical |

### 7.5 Inventory Management

| ID | Requirement | Priority |
|---|---|---|
| INV-01 | Add new products | Critical |
| INV-02 | View existing products | Critical |
| INV-03 | Edit product information | High |
| INV-04 | Deactivate or remove products safely | High |
| INV-05 | Search and filter products | High |
| INV-06 | Maintain unique product IDs | Critical |
| INV-07 | Display current stock availability | Critical |
| INV-08 | Automatically update stock after sales | Critical |
| INV-09 | Automatically update stock after purchases | Critical |
| INV-10 | Prevent negative inventory quantities | Critical |
| INV-11 | Maintain configurable minimum stock levels | High |
| INV-12 | Generate low-stock and out-of-stock alerts | High |
| INV-13 | Track batch-level quantities | High |
| INV-14 | Track expiry dates | High |
| INV-15 | Generate near-expiry alerts | High |
| INV-16 | Record damaged and expired product adjustments | High |
| INV-17 | Maintain inventory movement history | High |
| INV-18 | Support physical stock reconciliation | Medium |

### 7.6 Dashboard

| ID | Requirement | Priority |
|---|---|---|
| DASH-01 | Display total sales revenue | High |
| DASH-02 | Display gross profit | High |
| DASH-03 | Display total products | High |
| DASH-04 | Display low-stock product count | High |
| DASH-05 | Display out-of-stock product count | High |
| DASH-06 | Display daily sales charts | High |
| DASH-07 | Display best-selling products | High |
| DASH-08 | Display predicted product demand | High |
| DASH-09 | Display important business insights | Medium |
| DASH-10 | Provide navigation to all core modules | High |

### 7.7 Sales Analytics

| ID | Requirement | Priority |
|---|---|---|
| ANA-01 | Calculate total sales revenue | High |
| ANA-02 | Calculate gross profit | High |
| ANA-03 | Calculate gross profit margin | High |
| ANA-04 | Calculate total quantity sold | High |
| ANA-05 | Calculate product-wise sales | High |
| ANA-06 | Calculate daily, weekly, and monthly sales | High |
| ANA-07 | Identify best-selling products | High |
| ANA-08 | Identify slow-moving products | Medium |
| ANA-09 | Calculate average daily sales | Medium |
| ANA-10 | Identify highest and lowest sales dates | Medium |
| ANA-11 | Export structured analytics results | High |
| ANA-12 | Support frontend data visualization | High |

### 7.8 Demand Forecasting

| ID | Requirement | Priority |
|---|---|---|
| FOR-01 | Load historical product-wise sales data | High |
| FOR-02 | Aggregate daily product demand | High |
| FOR-03 | Implement moving average forecasting | High |
| FOR-04 | Generate seven-day demand forecasts | High |
| FOR-05 | Display predicted product demand | High |
| FOR-06 | Evaluate forecasts using MAE and RMSE | High |
| FOR-07 | Compare alternative forecasting methods | Medium |
| FOR-08 | Export structured forecasting results | High |
| FOR-09 | Identify insufficient historical data | High |
| FOR-10 | Communicate forecasting limitations | High |
| FOR-11 | Explore seasonal demand forecasting | Medium |

### 7.9 Intelligent Restocking Recommendations

| ID | Requirement | Priority |
|---|---|---|
| REST-01 | Compare available inventory with predicted demand | High |
| REST-02 | Identify products at risk of stock shortages | High |
| REST-03 | Estimate suggested restock quantities | High |
| REST-04 | Consider minimum stock thresholds | High |
| REST-05 | Consider supplier lead time and safety stock | Medium |
| REST-06 | Consider product expiry constraints | Medium |
| REST-07 | Estimate purchase cost | High |
| REST-08 | Consider available purchasing budget | Medium |
| REST-09 | Rank products requiring urgent restocking | High |
| REST-10 | Display understandable recommendations | High |

### 7.10 Business Reports

| ID | Requirement | Priority |
|---|---|---|
| REP-01 | Generate sales reports | High |
| REP-02 | Generate purchase reports | High |
| REP-03 | Generate gross profit reports | High |
| REP-04 | Generate inventory reports | Medium |
| REP-05 | Generate low-stock reports | High |
| REP-06 | Generate expiry reports | Medium |
| REP-07 | Filter reports by date range | Medium |
| REP-08 | Export or print selected reports | Medium |

## 8. Data Requirements

### 8.1 Product Data

Each product should contain:

| Field | Description |
|---|---|
| product_id | Unique product identifier |
| product_name | Product name |
| category | Product category |
| unit | Selling or stock measurement unit |
| selling_price | Current selling price |
| available_stock | Current available quantity |
| reorder_level | Minimum recommended stock |
| status | Active or inactive product status |

### 8.2 Product Batch Data

Batch information should be maintained separately where applicable.

| Field | Description |
|---|---|
| batch_id | Unique internal batch identifier |
| product_id | Associated product identifier |
| batch_number | Manufacturer or supplier batch number |
| cost_price | Batch-specific unit purchase cost |
| expiry_date | Batch expiry date |
| available_quantity | Quantity remaining in the batch |

### 8.3 Sales Transaction Data

| Field | Description |
|---|---|
| sale_id | Unique sales transaction identifier |
| invoice_number | Unique invoice reference |
| sale_date | Date and time of sale |
| total_amount | Total transaction amount |
| payment_method | Recorded payment method |
| status | Transaction status |

### 8.4 Sales Item Data

A sales transaction may contain multiple sales items.

| Field | Description |
|---|---|
| sale_item_id | Unique sales item identifier |
| sale_id | Associated sales transaction |
| product_id | Sold product identifier |
| batch_id | Associated product batch, if applicable |
| quantity_sold | Quantity sold |
| selling_price | Unit selling price at the time of sale |
| cost_price | Recorded unit cost associated with the sale |
| total_sales | Item-level sales revenue |
| gross_profit | Item-level gross profit |

### 8.5 Supplier Data

| Field | Description |
|---|---|
| supplier_id | Unique supplier identifier |
| supplier_name | Supplier or business name |
| contact_number | Supplier contact information, if required |
| address | Supplier business address, if required |
| status | Active or inactive supplier status |

### 8.6 Purchase Transaction Data

| Field | Description |
|---|---|
| purchase_id | Unique purchase transaction identifier |
| supplier_id | Associated supplier identifier |
| invoice_reference | Supplier invoice reference |
| purchase_date | Date and time of purchase |
| total_purchase_cost | Total purchase cost |
| status | Transaction status |

### 8.7 Purchase Item Data

| Field | Description |
|---|---|
| purchase_item_id | Unique purchase item identifier |
| purchase_id | Associated purchase transaction |
| product_id | Purchased product identifier |
| batch_id | Associated product batch |
| quantity_purchased | Purchased quantity |
| cost_price | Unit purchase cost |
| total_cost | Total purchase item cost |

### 8.8 Inventory Movement Data

| Field | Description |
|---|---|
| movement_id | Unique inventory movement identifier |
| product_id | Associated product |
| batch_id | Associated batch, if applicable |
| movement_type | Sale, purchase, return, or adjustment |
| quantity_change | Signed quantity added or deducted |
| reference_id | Associated transaction identifier |
| movement_date | Date and time of movement |
| reason | Reason for the inventory movement |

### 8.9 Analytics and Forecast Data

The analytics service should receive structured historical transaction data containing:

- Sale date.
- Product ID.
- Product name.
- Quantity sold.
- Unit cost price.
- Unit selling price.
- Total sales revenue.
- Gross profit.

Forecasting results should contain:

- Product ID.
- Product name.
- Predicted daily demand.
- Predicted demand for the selected forecast period.
- Forecast start and end dates.
- Model name.
- Data source.
- Evaluation metrics, when available.

## 9. Business Rules

### BR-01: Product Identification

Each product must have a unique and consistent product ID across inventory, sales, purchases, analytics, and forecasting modules.

### BR-02: Sales Stock Deduction

Every successfully confirmed sale must deduct the sold quantity from available inventory.

### BR-03: Purchase Stock Addition

Every successfully confirmed purchase must increase available inventory by the received quantity.

### BR-04: Stock Availability

A sale cannot be confirmed if the required quantity exceeds available sellable stock.

### BR-05: Transaction Consistency

Saving a sales transaction and deducting inventory must occur as one atomic operation.

Saving a purchase transaction and adding inventory must also occur as one atomic operation.

### BR-06: Failed Transactions

Failed or incomplete transactions must not incorrectly modify inventory.

### BR-07: Duplicate Transaction Prevention

Repeated submission of the same sales or purchase transaction must not cause repeated stock updates.

### BR-08: Inventory History

Every stock movement must be recorded to support inventory reconciliation and troubleshooting.

### BR-09: Financial Calculations

For the simplified prototype:

```text
Item Sales Revenue = Quantity Sold * Selling Price

Item Purchase Cost = Quantity Purchased * Cost Price

Gross Profit = Sales Revenue - Cost of Goods Sold

Gross Profit Margin = (Gross Profit / Sales Revenue) * 100
```

Gross profit margin must be handled safely when total sales revenue is zero.

Discounts, taxes, returns, and additional charges must be included appropriately when those features are introduced.

### BR-10: Historical Price Preservation

Historical sales must preserve the selling price and associated cost at the time of the transaction.

Updating a product's current price must not change historical invoices or analytics results.

### BR-11: Expired Products

Expired products must not be treated as available sellable inventory.

### BR-12: Batch Tracking

Products with multiple batches should maintain separate batch quantities and expiry dates.

Stock deduction should identify the relevant batch. Earlier-expiring eligible batches should be prioritized where appropriate.

### BR-13: Product Removal

Products with historical transactions should not be permanently deleted in a manner that breaks existing sales or purchase records.

Product deactivation is preferred.

### BR-14: Stock Returns and Adjustments

Returns, damaged stock, expired stock, and manual corrections must be recorded as controlled inventory movements.

Only eligible customer returns accepted back into sellable stock should increase available inventory.

### BR-15: Forecasting Data

Forecasting must use historical data available before the forecast period.

Future observations must not be used during model training or prediction.

### BR-16: Missing Sales Data

Missing records must not automatically be interpreted as zero demand unless transaction coverage is known to be complete.

Stock shortages and incomplete recording can affect observed sales quantities.

### BR-17: Forecasting Recommendations

Forecasting results are estimates rather than guaranteed future demand.

Restocking recommendations must be reviewed by the shopkeeper.

## 10. Non-Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| NFR-01 | Usability | The interface should be easy for shopkeepers with limited technical experience |
| NFR-02 | Responsiveness | The application should support common desktop and mobile screen sizes |
| NFR-03 | Performance | Product search and transaction operations should respond promptly |
| NFR-04 | Reliability | Inventory and transaction records should remain consistent |
| NFR-05 | Security | Unauthorized users must not access business information |
| NFR-06 | Privacy | Sensitive business and personal information must be protected |
| NFR-07 | Maintainability | Modules should follow an organized and reusable structure |
| NFR-08 | Scalability | The architecture should support growth in products and transactions |
| NFR-09 | Modularity | Frontend, backend, and analytics services should have clear responsibilities |
| NFR-10 | Explainability | Forecasts and recommendations should be understandable |
| NFR-11 | Data Integrity | Invalid or duplicate records must be prevented |
| NFR-12 | Recoverability | The system should support backup and recovery mechanisms |
| NFR-13 | Language | The initial interface should support English |
| NFR-14 | Testability | Core business operations should support automated testing |
| NFR-15 | Accessibility | Interfaces should use readable labels, contrast, and accessible controls |

## 11. Integration Requirements

### 11.1 Frontend and Backend Integration

The frontend will communicate with the Java backend using structured REST APIs.

The backend will be responsible for:

- Authentication.
- Product management.
- Supplier management.
- Billing.
- Purchase recording.
- Inventory updates.
- Transaction validation.
- Database operations.

### 11.2 Backend and Python Analytics Integration

The Java backend will provide validated historical sales and inventory data to the Python analytics service through an agreed data exchange mechanism.

The Python analytics service will be responsible for:

- Data preprocessing.
- Sales analytics.
- Gross profit analysis.
- Demand forecasting.
- Forecast evaluation.
- Stock shortage predictions.
- Restocking recommendations.

The final integration mechanism will be agreed upon by the development team.

### 11.3 Analytics and Frontend Integration

The frontend will display analytics and forecasting results using structured JSON responses and Chart.js visualizations.

The current prototype uses generated JSON files.

The planned application will retrieve updated data through backend integration rather than relying exclusively on static JSON files.

## 12. Technology Requirements

| Component | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Charting | Chart.js |
| Backend | Java |
| Proposed Backend Framework | Spring Boot |
| Database | To be finalized |
| Data Analytics | Python, Pandas |
| Baseline Forecasting | Moving Average |
| Forecast Evaluation | MAE, RMSE |
| Data Exchange | CSV, JSON, REST APIs |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |

## 13. Dataset Requirements

The initial implementation uses a synthetic medical shop dataset containing:

- 50 sales records.
- 10 unique products.
- 18 days of sales history.
- Consistent product identifiers.
- Sale dates.
- Quantities sold.
- Cost prices.
- Selling prices.
- Sales revenue.
- Gross profit.

### Purpose

The dataset supports:

- Initial analytics development.
- Data integration testing.
- Dashboard visualization.
- Baseline forecasting experiments.
- Model evaluation practice.

### Limitations

Synthetic data does not establish actual business performance or commercial forecasting accuracy.

The application should gradually collect real transaction data with the shopkeeper's permission.

Personal information and confidential business information must not be uploaded to the public repository.

## 14. Testing and Acceptance Criteria

| Test Scenario | Expected Result |
|---|---|
| Confirm a valid sales transaction | Sale is recorded and inventory decreases |
| Confirm a valid purchase transaction | Purchase is recorded and inventory increases |
| Sell more than available stock | Transaction is rejected |
| Submit the same sale twice | Inventory is deducted only once |
| Submit the same purchase twice | Inventory is increased only once |
| Transaction fails during database update | No partial transaction or incorrect stock change remains |
| Cancel an unconfirmed transaction | Inventory remains unchanged |
| Process an authorized return | Inventory and transaction records update according to the return type |
| Sell an expired product | Transaction is rejected |
| Stock falls below reorder level | Low-stock alert is generated |
| Update current product price | Historical transaction prices remain unchanged |
| Generate sales receipt | Receipt contains correct products, quantities, prices, and total |
| Generate sales report | Report values match recorded transactions |
| Generate purchase report | Report values match recorded purchases |
| Run analytics module | Valid structured analytics output is generated |
| Run forecasting module | Valid product-wise forecast results are generated |
| Evaluate forecasting model | MAE and RMSE are calculated using held-out observations |
| Historical data is insufficient | The system communicates the limitation |

### Example Inventory Acceptance Test

```text
Initial Stock: 50 units

Confirmed Sale: 5 units
Expected Stock: 45 units

Confirmed Purchase: 20 units
Expected Stock: 65 units

Attempted Sale: 70 units
Expected Result: Transaction Rejected

Final Expected Stock: 65 units
```

## 15. Project Scope

### Core Prototype Scope

- Login interface.
- Business dashboard.
- Product management.
- Integrated sales billing.
- Printable receipts.
- Supplier management.
- Purchase recording.
- Automatic inventory updates.
- Sales and purchase history.
- Low-stock alerts.
- Basic batch and expiry tracking.
- Sales analytics.
- Demand forecasting.
- Forecast evaluation.
- Basic restocking recommendations.
- Business reporting.
- Backend and database integration.

### Future Enhancement Scope

- Advanced machine learning models.
- Seasonal demand forecasting.
- Advanced purchase optimization.
- OCR-assisted invoice extraction.
- Barcode scanning.
- GST-compliant billing, subject to applicable requirements.
- Hindi voice assistant.
- Generative AI business reports.
- Multi-shop support.
- Advanced authentication and permissions.
- Cloud deployment.
- Automated backups.

## 16. Individual Team Responsibilities

### Arihant Jain — Team Lead, Analytics and AI

- Business requirement gathering.
- Project planning and coordination.
- Documentation.
- Synthetic dataset development.
- Sales data analysis.
- Gross profit and business analytics.
- Demand forecasting.
- Forecast evaluation.
- Predictive stock shortage analysis.
- Intelligent restocking recommendations.
- Budget-aware purchase suggestions.
- Analytics and backend integration.
- Data quality and model testing.

### Vaibhav — Frontend Development

- Login interface.
- Main dashboard.
- Navigation and sidebar.
- Responsive website design.
- Sales analytics visualization.
- Forecasting visualization.
- Billing interface.
- Printable receipt layout.
- Purchase management interface.
- Supplier management interface.
- Transaction history interfaces.
- Frontend and backend integration.
- Frontend testing.

### Eshu Ram — Inventory, Billing and Backend

- Inventory interface.
- Product management.
- Database schema design.
- Java backend implementation.
- REST API development.
- Billing and sales transaction logic.
- Supplier management.
- Purchase transaction logic.
- Automatic inventory updates.
- Batch and expiry tracking.
- Stock validation.
- Transaction integrity.
- Product returns and adjustments.
- Backend testing.

## 17. Requirements Validation Plan

Additional feedback will be collected from shopkeepers regarding:

- Existing billing workflow.
- Preferred billing and inventory software.
- Willingness to switch to an integrated application.
- Required invoice fields.
- Printed receipt preferences.
- Payment method requirements.
- Supplier and purchase management.
- Product returns.
- Damaged and expired product handling.
- Device preferences.
- Internet availability.
- Business report preferences.
- Purchasing budget constraints.

The requirements will be refined based on actual user feedback and technical feasibility.

## 18. Success Criteria

The project will aim to demonstrate:

- Successful creation of valid sales bills.
- Accurate stock deduction after sales.
- Accurate stock addition after purchases.
- Consistent recorded transaction history.
- Prevention of invalid stock transactions.
- Accurate sales and gross profit calculations.
- Product-wise demand forecasting.
- Transparent forecasting evaluation.
- Practical restocking recommendations.
- Reduced duplicate data entry.
- A usable interface for the target shopkeeper.
- Successful integration of all team modules.

Real-world success will be assessed through shopkeeper feedback, transaction accuracy, usability testing, and forecasting evaluation.

## 19. Assumptions and Limitations

- The initial application is a development prototype.
- The initial target scenario is a medical shop.
- The current dataset is synthetic.
- Historical digital sales data is unavailable from the interviewed shopkeeper.
- The forecasting model is currently a statistical baseline.
- The database technology has not yet been finalized.
- Spring Boot is a proposed Java backend framework.
- Integrated billing is a proposed core requirement requiring further shopkeeper validation.
- Advanced invoicing, security, and regulatory requirements will require additional implementation and verification.

## 20. Conclusion

VyaparAI aims to address the challenges of manual inventory management, disconnected billing workflows, inaccurate stock information, and limited business intelligence.

By combining billing, purchases, inventory management, sales analytics, and demand forecasting, the platform aims to reduce manual effort and create a consistent foundation for data-driven business decisions.

---

**Project:** VyaparAI

**Team:** The Build Trio
