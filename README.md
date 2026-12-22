
# VyaparAI — Intelligent Business Management Platform

**Smarter Decisions, Better Business.**

VyaparAI is an AI-assisted billing, inventory management, and business intelligence platform designed to help local shopkeepers, wholesalers, and small businesses in India manage sales, purchases, inventory, and future product demand through a unified application.

## Project Overview

Many small businesses rely on handwritten records, manual inventory verification, and estimation-based purchasing decisions.

Using separate applications for billing and inventory management can also result in duplicate data entry, inconsistent stock records, missing sales transactions, and unreliable business analytics.

VyaparAI aims to solve these problems by integrating digital billing, purchase management, inventory management, sales analytics, and intelligent demand forecasting into a single platform.

## Problem Statement

Based on an actual medical shopkeeper interview, the following business problems were identified:

- Manual inventory management.
- Daily sales recorded in handwritten notebooks.
- Lack of accurate stock information.
- Infrequent stock verification.
- Seasonal demand fluctuations.
- Frequent stock shortages during high-demand periods.
- Purchasing decisions based primarily on available funds.
- Lack of digital sales and purchase reports.
- Absence of historical digital sales records.

### Additional Product Adoption Challenge

If shopkeepers use separate applications for billing and inventory management, they may need to enter the same transaction multiple times.

This increases manual effort and may lead to missing sales records, inaccurate inventory information, unreliable demand forecasts, and reduced user adoption.

VyaparAI proposes integrated billing and purchase management to address this risk.

## Proposed Solution

VyaparAI aims to provide:

- Digital sales billing and receipt generation.
- Supplier and purchase management.
- Automated inventory updates.
- Sales and purchase transaction history.
- Product and inventory management.
- Batch number and expiry date tracking.
- Low-stock and expiry alerts.
- Sales and gross profit analytics.
- Product-wise demand forecasting.
- Intelligent restocking recommendations.
- Budget-aware purchasing suggestions.
- Automated business reports.
- A simple and responsive user interface.

## Development Status

VyaparAI is currently under active development.

The initial sales analytics and statistical demand forecasting modules have been implemented using synthetic medical shop sales data.

### Completed Features

- [x] Project initialization and documentation
- [x] Real-world business requirement gathering
- [x] Synthetic medical shop sales dataset
- [x] Responsive login page interface
- [x] Responsive business dashboard
- [x] Initial inventory dashboard structure
- [x] Product-wise sales analysis
- [x] Daily sales analysis
- [x] Gross profit analysis
- [x] Automated analytics JSON export
- [x] Dashboard integration with analytics JSON
- [x] Product-wise demand forecasting
- [x] Automated forecast JSON export

### Upcoming Features

- [ ] Integrated sales billing system
- [ ] Printable sales receipts
- [ ] Supplier management
- [ ] Purchase transaction recording
- [ ] Automatic stock deduction after sales
- [ ] Automatic stock addition after purchases
- [ ] Sales and purchase invoice history
- [ ] Functional inventory management
- [ ] Product returns and stock adjustments
- [ ] Batch number and expiry date management
- [ ] Java backend development
- [ ] Database integration
- [ ] Secure user authentication
- [ ] REST API integration
- [ ] Forecast evaluation using MAE and RMSE
- [ ] Improved forecasting techniques
- [ ] Predictive low-stock alerts
- [ ] Intelligent restocking recommendations
- [ ] Budget-aware purchasing recommendations
- [ ] Automated business reports
- [ ] Automated testing
- [ ] Cloud deployment

## Technology Stack

| Layer | Technology | Status |
|---|---|---|
| Frontend | HTML5, CSS3, JavaScript | In development |
| Data Visualization | Chart.js | Implemented |
| Backend | Java | Planned |
| Backend Framework | Spring Boot | Proposed |
| Database | To be finalized | Planned |
| Data Analysis | Python, Pandas | Implemented |
| Demand Forecasting | 7-Day Moving Average | Implemented |
| Model Evaluation | MAE, RMSE | Planned |
| Data Exchange | CSV, JSON | Implemented |
| API Communication | REST APIs | Planned |
| Version Control | Git, GitHub | Active |
| Development Environment | Visual Studio Code | Active |

## Core System Modules

### 1. Sales Billing Module

The proposed billing module will allow shopkeepers to record customer purchases and generate sales receipts directly within VyaparAI.

Planned capabilities include:

- Product search and selection.
- Multiple products in a single bill.
- Quantity and price calculation.
- Stock availability validation.
- Automatic bill amount calculation.
- Unique invoice number generation.
- Printable sales receipts.
- Sales invoice history.
- Automatic stock deduction after confirmed sales.

### 2. Purchase and Supplier Management

The proposed purchase module will manage incoming inventory and supplier transactions.

Planned capabilities include:

- Supplier information management.
- Purchase invoice recording.
- Product-wise purchase quantities.
- Purchase and cost price recording.
- Batch number and expiry date recording.
- Purchase transaction history.
- Automatic stock addition after confirmed purchases.

### 3. Inventory Management

The inventory module will maintain accurate product and stock information.

Planned capabilities include:

- Add, edit, view, and delete products.
- Search and filter products.
- Unique product identification.
- Current stock monitoring.
- Configurable low-stock thresholds.
- Batch-level stock management.
- Expiry date monitoring.
- Colour-coded stock alerts.
- Stock adjustment history.
- Automatic updates through sales and purchases.

### Inventory Update Logic

```text
Current Stock = Opening Stock
              + Confirmed Purchases
              - Confirmed Sales
              + Customer Returns Accepted into Stock
              - Supplier Returns
              - Damaged or Expired Stock
              +/- Authorized Stock Adjustments
```

Sales and purchase transactions will automatically update inventory once successfully recorded.

Failed or cancelled transactions must not incorrectly modify inventory.

### 4. Sales Analytics Module

The implemented sales analytics module processes structured sales data using Python and Pandas.

Current capabilities include:

- Total sales revenue calculation.
- Gross profit calculation.
- Gross profit margin calculation.
- Total quantity sold.
- Unique product count.
- Product-wise sales analysis.
- Daily revenue and gross profit analysis.
- Best-selling product identification.
- Highest and lowest daily revenue identification.
- Average daily sales calculation.
- Automated JSON export for frontend visualization.

#### Sample Analytics Results

| Metric | Result |
|---|---:|
| Sales Records | 50 |
| Unique Products | 10 |
| Historical Sales Days | 18 |
| Total Sales Revenue | INR 7,760 |
| Gross Profit | INR 2,175 |
| Total Quantity Sold | 140 units |
| Gross Profit Margin | 28.03% |
| Average Daily Revenue | INR 431.11 |

These results are generated from synthetic data and do not represent actual business performance.

### 5. Demand Forecasting Module

VyaparAI currently implements a statistical forecasting baseline using the 7-day moving average technique.

The module estimates future product demand using historical product-wise sales quantities.

Current capabilities include:

- Historical demand aggregation.
- Product-wise daily sales quantity analysis.
- Moving average calculation.
- Seven-day demand estimation.
- Identification of products with high predicted demand.
- Forecast JSON generation.

#### Sample Forecast Results

| Product | Predicted Weekly Demand |
|---|---:|
| Bandage | 11 |
| Disposable Mask Pack | 11 |
| Adhesive Bandage Pack | 8 |
| Antiseptic Liquid | 6 |
| ORS Sachet | 6 |
| Crepe Bandage | 5 |
| Cotton | 4 |
| Glucose Powder | 4 |
| Thermometer | 2 |
| Sanitizer | 0 |

**Total predicted demand:** 57 units.

#### Forecasting Limitations

The current model uses a small synthetic dataset and a moving average baseline.

It has not yet been formally evaluated using MAE and RMSE.

Larger historical datasets, model evaluation, and real-world testing are necessary before reliable commercial forecasting performance can be established.

A zero-demand prediction does not guarantee that a product will have no future demand.

### 6. Intelligent Restocking Recommendations

The proposed restocking module will combine:

- Predicted product demand.
- Available stock.
- Minimum stock thresholds.
- Supplier lead time.
- Safety stock.
- Product expiry information.
- Available purchasing budget.

The system will aim to recommend suitable products and quantities for restocking.

Recommendations will support shopkeeper decisions rather than automatically placing purchase orders.

## System Architecture

VyaparAI follows a modular architecture that allows frontend, backend, and analytics modules to be developed and tested independently.

### Current Implementation

```text
       Synthetic Sales Dataset
                CSV
                 |
                 v
       Python Analytics Service
       /                       \
      v                         v
Sales Analysis          Demand Forecasting
      |                         |
      v                         v
analytics_data.json     forecast_data.json
      |
      v
JavaScript and Chart.js Dashboard
```

### Planned System Architecture

```text
             Web Application
        HTML / CSS / JavaScript
                    |
                 REST APIs
                    |
              Java Backend
                    |
       +------------+------------+
       |            |            |
   Billing       Purchases    Inventory
       |            |            |
       +------------+------------+
                    |
                 Database
                    |
              Data Exchange
                    |
           Python Analytics Service
          /           |            \
         /            |             \
 Sales Analytics  Forecasting  Restock Suggestions
         \            |             /
          +-----------+------------+
                      |
                Business Dashboard
```

### Planned Transaction Workflow

```text
Customer Purchases Product
            |
            v
Shopkeeper Creates Sales Bill
            |
            v
Validate Product and Stock
            |
            v
Save Sale and Update Inventory
            |
            v
Generate Sales Receipt
            |
            v
Update Sales Analytics
            |
            v
Refresh Demand Forecast
```

## Repository Structure

```text
VyaparAI/
|
|-- ai-service/
|   |-- sales_analysis.py
|   |-- demand_forecasting.py
|   |-- requirements.txt
|
|-- backend/
|
|-- dataset/
|   |-- sample_sales.csv
|
|-- docs/
|   |-- PROJECT_OBJECTIVES.md
|   |-- REQUIREMENTS.md
|
|-- frontend/
|   |-- analytics/
|   |   |-- analytics_data.json
|   |   |-- forecast_data.json
|   |-- dashboard/
|   |-- inventory/
|   |-- login/
|   |-- assets/
|
|-- tests/
|-- .gitignore
|-- README.md
```

Additional directories will be introduced as billing, purchases, backend APIs, and testing modules are implemented.

## Getting Started

### Prerequisites

- Git
- Python 3.13
- Visual Studio Code
- Web browser
- Live Server extension for Visual Studio Code (recommended)

### Clone the Repository

```bash
git clone https://github.com/jainarihantdev1234-netizen/VyaparAI.git
cd VyaparAI
```

### Install Python Dependencies

```bash
py -3.13 -m pip install -r ai-service/requirements.txt
```

### Run Sales Analytics

```bash
py -3.13 ai-service/sales_analysis.py
```

Generated output:

```text
frontend/analytics/analytics_data.json
```

### Run Demand Forecasting

```bash
py -3.13 ai-service/demand_forecasting.py
```

Generated output:

```text
frontend/analytics/forecast_data.json
```

### Run the Frontend

1. Open the project in Visual Studio Code.
2. Install the Live Server extension.
3. Open `frontend/login/login.html`.
4. Right-click and select Open with Live Server.

The current application is a development prototype. Secure authentication, live database connectivity, and the integrated transaction system are not yet implemented.

## Team — The Build Trio

| Member | Role | GitHub |
|---|---|---|
| Arihant Jain | Team Lead, Business Analytics and AI | [GitHub](https://github.com/jainarihantdev1234-netizen) |
| Vaibhav | Frontend Development and Data Visualization | [GitHub](https://github.com/vaibhavv1903) |
| Eshu Ram | Inventory, Billing and Backend Development | [GitHub](https://github.com/eshuram) |

## Individual Responsibilities

### Arihant Jain

- Project planning and team coordination.
- Business requirement gathering.
- Project documentation.
- Synthetic dataset development.
- Python and Pandas sales analytics.
- Demand forecasting.
- Model evaluation and comparison.
- Sales data quality validation.
- Predictive low-stock analysis.
- Intelligent restocking recommendations.
- Budget-aware purchase recommendations.
- Analytics and backend integration.

### Vaibhav

- Login and dashboard development.
- Responsive user interface.
- Navigation and sidebar development.
- Chart.js data visualization.
- Sales analytics page.
- Demand forecasting visualization.
- Sales billing interface.
- Purchase management interface.
- Printable receipt layout.
- Sales and purchase history interfaces.
- Frontend and backend integration.

### Eshu Ram

- Inventory management interface.
- Product management functionality.
- Java backend development.
- Database design and integration.
- REST API development.
- Supplier management.
- Sales billing logic.
- Purchase recording.
- Automatic inventory updates.
- Stock availability validation.
- Batch and expiry management.
- Transaction consistency.
- Product returns and stock adjustments.

## Contribution Guidelines

All team members should develop their assigned modules using individual or feature-specific Git branches.

### Recommended Workflow

1. Synchronize with the latest main branch.
2. Switch to the assigned development branch.
3. Implement the assigned feature.
4. Test the changes locally.
5. Stage relevant files.
6. Create a meaningful commit.
7. Push changes to GitHub.
8. Create a pull request targeting main.
9. Review and merge the pull request.

```bash
git switch your-branch
git fetch origin
git merge origin/main
git status
git add path/to/changed-file
git commit -m "Describe the implemented feature"
git push origin your-branch
```

Team members should coordinate before modifying files owned by another member.

## Testing Strategy

The project aims to implement:

- Sales calculation tests.
- Inventory update tests.
- Stock availability validation tests.
- Purchase transaction tests.
- Duplicate transaction prevention tests.
- JSON and API integration tests.
- Forecast evaluation tests.
- Responsive interface testing.
- End-to-end transaction testing.
- Shopkeeper usability testing.

## Future Enhancements

- Advanced machine learning forecasting models.
- Seasonal demand analysis.
- OCR-based invoice extraction.
- Barcode scanning.
- GST-compliant invoicing, subject to applicable requirements.
- Hindi and English voice-based business assistant.
- AI-generated business reports.
- Multi-shop management.
- Automated data backups.
- Cloud deployment.

## Data Privacy and Security

The current prototype uses synthetic sales data for development and testing.

Actual business, customer, supplier, or patient-related information must not be uploaded to the public repository without appropriate authorization and privacy safeguards.

Database credentials, passwords, and API keys must not be committed to GitHub.

## Project Vision

Our goal is to develop an affordable, accessible, and intelligent business management platform that reduces manual work, maintains reliable business records, and helps small businesses make better inventory and purchasing decisions.

---

Developed by **The Build Trio**

**VyaparAI — Smarter Decisions, Better Business.**
