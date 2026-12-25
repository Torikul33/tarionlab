# TariON Core target architecture

Internal design reference. These layers describe planned capabilities.

## 1. TariON Core

The intelligent business operating system brings shared services, business modules and customer workspaces together.

- **Shared services** One foundation for identity, data and approvals.
- **Business functions** Modules organized around the work of each team.
- **Customer workspaces** A structure for companies, branches and departments.

## 2. Platform Super Admin

Central controls for managing customer organizations and their subscriptions.

- **Tenant management** Register and manage customer organizations.
- **Licensing** Assign product editions and module licenses.
- **Subscriptions** Track renewals and subscription status.
- **Security** Set platform policies and review administrator access.

## 3. Shared Platform Foundation

Common services for identity, data and workflows across every business core.

- **Identity & Security** Define who can sign in and what each role can access across company boundaries.
- **Workflow Engine** Route approvals, assign tasks and handle delays across teams.
- **AI & Analytics** Combine reports with assisted analysis and human review.
- **Master Data** Keep customer, supplier and item records consistent across departments.
- **API Integration** Map fields between systems and track data exchanges.
- **Documents & Forms** Capture structured requests and keep supporting documents together.
- **Notifications** Deliver reminders and alerts when work changes hands.
- **Audit & Compliance** Trace changes, approvals and exceptions back to their source records.
- **System Configuration** Set up business rules, fields and connections for each organization.

## 4. Business Cores

Explore the business functions that connect teams across the organization.

- **Finance** Track cash flow, manage billing and reconcile expenses.
- **Sales & CRM** Follow prospects from first contact to a confirmed order.
- **Procurement** Compare supplier offers and track purchase orders through receipt.
- **Inventory** Plan replenishment and trace stock movements across warehouses.
- **Human Capital** Coordinate recruiting, employee records, attendance and pay.
- **Projects** Plan tasks, assign resources and track delivery against budget.
- **Contracts** Review agreements, track obligations and prepare for renewals.
- **Services** Coordinate customer requests, field visits and service monitoring.
- **Manufacturing** Connect production planning with material usage and output.
- **Assets & Facilities** Track equipment, property and maintenance responsibilities.
- **Logistics** Coordinate shipments, routes and proof of delivery.
- **Administration** Organize internal communication, records, approvals and reporting.

## 5. Module Entitlement Engine

Rules that determine which modules and features each customer can use.

- **Activation** Enable the modules in a customer’s subscription.
- **Dependencies** Check which supporting modules are required.
- **Permissions** Limit actions by role and workspace.
- **Feature licensing** Match features to the selected edition.

## 6. Industry Packs

Proposed combinations of modules for the workflows of each industry.

- **IT & Integration** Coordinate deployments, infrastructure monitoring and incident response.
- **Construction** Track site budgets, purchases and subcontractor commitments.
- **Contracting** Plan jobs from a signed contract through milestone billing.
- **Manpower** Schedule staff, record attendance and prepare payroll.
- **Trading** Coordinate supplier orders, stock availability and customer sales.
- **Retail** Match customer orders with store stock and invoicing.
- **Manufacturing** Plan production around material availability and supplier lead times.
- **Internet & Telecom** Follow service activation, network performance and customer incidents.
- **Facilities** Assign maintenance work across properties and equipment.
- **Logistics** Connect warehouse dispatch to delivery and invoicing.
- **Professional Services** Turn client commitments into scheduled work and billable time.
- **Real Estate** Track prospects, lease terms and rental payments.
- **Hospitality** Coordinate guest service, team schedules and facility upkeep.
- **E-Commerce** Connect storefront orders with stock, delivery and support.
- **Engineering** Coordinate technical documents, project resources and equipment.

## 7. Commercial Product Editions

Compare ways to select modules for a single team or a whole enterprise.

- **Standalone Module** Choose a single business module for one workflow.
- **Business Suite** Group modules for teams that share a business process.
- **Industry Edition** Select a proposed industry configuration and review its modules.
- **Enterprise Edition** Plan an approved combination of modules for multiple business units.

## 8. Customer Workspaces

The organizational hierarchy determines where teams work and which records they can access.

- **Tenant** The customer’s environment.
- **Company** A business entity within the tenant.
- **Branch** A company location or operating unit.
- **Department** A team within a branch.
- **User** An individual with an assigned role.