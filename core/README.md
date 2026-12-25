# TariON Core

Business modules and features are part of the existing TariON Lab Core page. From the repository root with Node 26, run

    npm --prefix core ci
    npm start

Open http://127.0.0.1:8137/products/core/index.html#business-modules or set PORT before startup. The process binds to loopback. The root start command builds the corporate pages and runs one server. The static snapshot includes search and feature dialogs. Use the integrated server for live catalog updates, nested routes and form submissions. Run the remaining commands inside core/.

## Storage and publishing

db.ts runs versioned migrations inside a transaction before listening. Version 1 creates the thirteen catalog tables, an inquiry inbox and initial content from seed.ts, benefits.ts and packages.ts. It runs once. Later changes to seed files do not overwrite edits. SQLite uses catalog.sqlite by default. For PostgreSQL set CORE_DATABASE_URL to a **dedicated** database connection string with verified TLS and migration privileges, supplied through a secret manager. Changing databases does not transfer existing edits. Back up the database and uploads together.

In a private interactive terminal run **node credentials.ts admin**. Save the generated password and set the printed CORE_ADMIN_HASH in the server environment. Repeat with editor for CORE_EDITOR_HASH if desired. Restart the server and open /products/core/admin/ with the matching lowercase username. Without configuration both roles are locked. HTTP Basic credentials are cached by browsers. Use a private session and close it when finished. Rotate by generating a replacement hash and restarting. Use HTTPS outside loopback and set CORE_ORIGIN to the exact external origin without a trailing slash. Preserve the request Host at the proxy.

Administrators manage all tables and see inquiries. Editors can read the catalog and write modules, feature groups, features and media. Select a table and a record or add one. Choose a unique lowercase slug and numeric sort order. Check visible to publish. Uncheck to withdraw a record or relationship. Hidden parents hide dependent records. Use Lucide PascalCase icon names or upload PNG, JPEG or WebP files. Uploaded images are converted to WebP. Use the media name as alternative text. Maintain release and application status separately after verification. Pricing plans use editable names and descriptions for published commercial terms. No payments or entitlement enforcement are enabled. Enterprise membership denotes candidates for approval.

## Verification and release boundaries

    npx tsc
    npm test

Tests use installed Google Chrome via Playwright, temporary credentials, an in-memory database and a loopback port. They write preview.png. The public templates live in view.ts, detail.ts and packages.ts. browse.ts handles search and comparisons. sales.ts stores inquiries for manual review without outbound mail. admin.ts enforces authentication and write permissions. The launcher interface in packages.ts reserves future customer state outside the public catalog.

Before launch test migrations against staging PostgreSQL, configure HTTPS, review proxy rate limits and shared role credentials, set inquiry retention and access policies, and verify backup recovery and upload storage. Review proposed integrations, benefit copy, package membership and pricing with product owners. The initial modules use one expandable group with two feature entries each. Additional groups and descriptions can be added in administration. No production deployment is included.

## Core module navigation

The corporate product page presents the business cores, module directory, industry solutions and product editions. architecture.ts holds the proposed mappings between nine foundation capabilities, twelve business cores, fifteen packs, four editions and published module IDs. These are presentation groupings. They do not activate software or assign permissions. Each module has one primary core in the directory and can appear in multiple packs. The underlying eight administrative categories remain intact.

feature-page.ts renders dedicated module pages with the corporate layout. From the repository root, run node build.ts to regenerate the static overview and the pages under dist/products/core/modules. The integrated server resolves published modules at request time. Static exports are snapshots and should be regenerated and checked for obsolete pages after publication changes.


The eight-layer design lives in internal.ts and ARCHITECTURE.md outside the public build. The demo form requires the integrated server (npm start from the root).

## Catalog naming and content

Corporate products keep their TariON names. Core uses short module names inside its own pages. The stable IDs flow, mail, monitor and ai display as Workflow Automation, Shared Inbox, Service Monitoring and NEXA AI. The full-site search requests published module names and capability headings from /products/core/module-index.json on the integrated server.

Migrations 3 and 4 align default names, industry records and capability descriptions. Descriptions are stored in the database and matched against the original defaults before replacement. Keep capability-copy.ts in the same group order as seed.ts. Published industry records and their module associations supply both the overview and solutions routes. The existing property industry URL remains valid for Real Estate.

## Solution finder and SEO

The homepage and site search use src/finder.js. Goals, aliases, prefix matching and typo handling rank the catalog locally. Ctrl+K or Cmd+K opens the finder. The integrated server supplies published module and segment data at /products/core/module-index.json and /products/core/discovery.json. Queries stay in the browser. Following a result sends the chosen route, feature identifier or comparison slugs. The static build alone has corporate search only.

src/seo.ts defaults to https://tarionlab.com. Set TARION_SITE_URL consistently at build and startup if the production origin changes. The static build lists prerendered routes. The integrated server adds public server-rendered routes and refreshes module URLs from the published catalog. /robots.txt and /sitemap.xml are served at the domain root. Before launch check the origin, HTTPS and redirect rules. No deployment or webmaster account submission is automated.
