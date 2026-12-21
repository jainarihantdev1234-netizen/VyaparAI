# VyaparAI

**AI-assisted inventory, sales and demand forecasting for small businesses in India.**

> Development status: Planning and initial setup. Features below are planned, not yet implemented unless marked complete.

## Problem

Small shopkeepers and wholesalers may rely on manual records and fragmented tools to track inventory and sales. This can make it difficult to recognize stock shortages, identify slow-moving goods, plan purchases and understand business performance.

## Proposed Solution

VyaparAI will combine product management, sales recording, stock alerts, sales analytics and a simple demand forecasting baseline in a single web application. The prototype will use synthetic sample data and a beginner-friendly interface.

## Planned Features

- Product inventory: add, view, edit and delete products.
- Sales recording: validate quantities and reduce available stock when a sale is recorded.
- Low-stock alerts using configurable reorder levels.
- Dashboard: product count, total sales and low-stock summary.
- Sales analytics: daily/weekly revenue, product-wise sales and charts.
- Demand forecasting: moving-average baseline using historical sample sales, evaluated against held-out observations.
- Restocking suggestions: estimated demand versus available stock, with assumptions shown.

### Future enhancements

- React-based frontend, Express REST APIs and MongoDB, as the project matures.
- Secure user authentication, multi-shop support, cloud deployment and automated backups.
- OCR-assisted invoice entry, Hindi voice assistant and AI-generated reports.

## Technology Stack

| Layer | Initial prototype | Planned extension |
|---|---|---|
| Frontend | HTML, CSS, JavaScript | React |
| Data storage | Browser localStorage, synthetic CSV/JSON | MongoDB via backend |
| Backend | Optional Node.js / Express service | REST APIs |
| Analytics | JavaScript, Python, CSV/Pandas as needed | Further ML experiments |
| Version control | Git and GitHub | Pull requests and automated tests |

## Repository Structure

```text
VyaparAI/
├── frontend/
│   ├── login/             # Vaibhav
│   ├── dashboard/         # Vaibhav
│   ├── inventory/         # Eshu
│   ├── analytics/         # Vaibhav
│   └── assets/            # Shared images and CSS
├── backend/               # Eshu
├── ai-service/            # Arihant
├── dataset/               # Arihant
├── docs/
│   └── PROJECT_OBJECTIVES.md
├── tests/                 # All members
├── .gitignore
└── README.md
```

## Team — The Build Trio

| Member | GitHub | Role | Proposed branch |
|---|---|---|---|
| Arihant Jain | [jainarihantdev1234-netizen](https://github.com/jainarihantdev1234-netizen) | Team lead, sales analytics and AI | Arihant |
| Vaibhav | [vaibhavv1903](https://github.com/vaibhavv1903) | Frontend, dashboard and navigation | Vaibhav |
| Eshu Ram | [eshuram](https://github.com/eshuram) | Inventory and backend | Eshu |

Branch names are case-sensitive. Use the actual assigned branch if it differs from the proposed name.

## Getting Started

Prerequisites: Git and a code editor such as VS Code. Python and Node.js will be needed only for the relevant later modules.

```bash
git clone https://github.com/jainarihantdev1234-netizen/VyaparAI.git
cd VyaparAI
code .
```

The repository is initially documentation and folders. Once HTML pages exist, serve the frontend using a local development server (for example, VS Code Live Server), rather than opening individual pages from unrelated file origins. Backend and forecasting run instructions will be added when those modules are implemented.

## Collaboration Workflow

1. Accept the repository collaborator invitation.
2. Fetch changes with `git fetch origin`.
3. Create new work from current main or switch to your existing assigned branch.
4. Work only on your assigned files unless a shared change is agreed.
5. Test changes and commit the relevant files with a descriptive message.
6. Push your branch and open a pull request targeting main.
7. Ask a different member to review and test before merging.
8. Update main and merge the latest main into your working branch before the next task.

Example for Arihant (after the branch exists locally):

```bash
git switch Arihant
git add frontend/analytics
git commit -m "Add sales analytics page"
git push -u origin Arihant
```

## Development Roadmap

- Phase 1 — Foundation: Confirm requirements, create structure and build static HTML/CSS pages.
- Phase 2 — Core functionality: Implement inventory CRUD, sales recording, local persistence, stock alerts and dashboard.
- Phase 3 — Analytics and integration: Implement and evaluate forecasting; integrate restocking suggestions and optional backend.
- Phase 4 — Testing and deployment: Test, fix bugs, document, demonstrate and deploy a prototype if feasible.

## Data and Privacy

Use synthetic data in the public repository. Never commit real customer information, private invoices, business records, passwords, API keys, database URLs or .env files. A login screen is only a UI prototype until secure authentication is implemented. Forecasts are estimates, not guarantees.

See [Project Objectives](docs/PROJECT_OBJECTIVES.md) for scope, objectives and acceptance criteria.
