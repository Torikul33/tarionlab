import { foundation, cores, industries, editions } from "./architecture.ts";
type Segment = (typeof cores)[number];
type Layer = {
  title: string;
  glyph: string;
  summary: string;
  items?: Segment[];
  symbols?: string[];
  notes?: string[][];
};
export const layers: Layer[] = [
  {
    title: "TariON Core",
    glyph: "Layers",
    summary:
      "The intelligent business operating system brings shared services, business modules and customer workspaces together.",
    notes: [
      ["Shared services", "One foundation for identity, data and approvals."],
      ["Business functions", "Modules organized around the work of each team."],
      [
        "Customer workspaces",
        "A structure for companies, branches and departments.",
      ],
    ],
  },
  {
    title: "Platform Super Admin",
    glyph: "ShieldCheck",
    summary:
      "Central controls for managing customer organizations and their subscriptions.",
    notes: [
      ["Tenant management", "Register and manage customer organizations."],
      ["Licensing", "Assign product editions and module licenses."],
      ["Subscriptions", "Track renewals and subscription status."],
      ["Security", "Set platform policies and review administrator access."],
    ],
  },
  {
    title: "Shared Platform Foundation",
    glyph: "Blocks",
    summary:
      "Common services for identity, data and workflows across every business core.",
    items: foundation,
    symbols: [
      "ShieldCheck",
      "Workflow",
      "ChartNoAxesCombined",
      "Database",
      "Cable",
      "Files",
      "Bell",
      "ClipboardCheck",
      "Settings",
    ],
  },
  {
    title: "Business Cores",
    glyph: "LayoutGrid",
    summary:
      "Explore the business functions that connect teams across the organization.",
    items: cores,
    symbols: [
      "Landmark",
      "Handshake",
      "ShoppingCart",
      "Boxes",
      "Users",
      "PanelsTopLeft",
      "FileSignature",
      "Headset",
      "Factory",
      "Building2",
      "Truck",
      "Settings2",
    ],
  },
  {
    title: "Module Entitlement Engine",
    glyph: "KeyRound",
    summary:
      "Rules that determine which modules and features each customer can use.",
    notes: [
      ["Activation", "Enable the modules in a customer’s subscription."],
      ["Dependencies", "Check which supporting modules are required."],
      ["Permissions", "Limit actions by role and workspace."],
      ["Feature licensing", "Match features to the selected edition."],
    ],
  },
  {
    title: "Industry Packs",
    glyph: "Factory",
    summary:
      "Proposed combinations of modules for the workflows of each industry.",
    items: industries,
    symbols: [
      "Cable",
      "HardHat",
      "FileSignature",
      "Users",
      "ArrowLeftRight",
      "Store",
      "Factory",
      "Radio",
      "Building2",
      "Truck",
      "BriefcaseBusiness",
      "House",
      "Hotel",
      "ShoppingBag",
      "DraftingCompass",
    ],
  },
  {
    title: "Commercial Product Editions",
    glyph: "Package",
    summary:
      "Compare ways to select modules for a single team or a whole enterprise.",
    items: editions,
    symbols: ["Box", "Boxes", "Factory", "Building2"],
  },
  {
    title: "Customer Workspaces",
    glyph: "Network",
    summary:
      "The organizational hierarchy determines where teams work and which records they can access.",
    notes: [
      ["Tenant", "The customer’s environment."],
      ["Company", "A business entity within the tenant."],
      ["Branch", "A company location or operating unit."],
      ["Department", "A team within a branch."],
      ["User", "An individual with an assigned role."],
    ],
  },
];
