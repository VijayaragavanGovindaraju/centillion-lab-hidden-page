export const siteData = {
  ui: {
    search: "Search // CMD+K",
    searchTitle: "Global intelligence search",
    searchPlaceholder: "Search industries, offerings, nodes, capabilities, or scenarios…",
    close: "[ Close × ]",
    inspector: "Centillion Labs // Reference inspector",
    simulator: "[ Jump to simulator ↗ ]",
    addToScope: "[ Add to scope brief + ]",
    noResults: "No matches found.",
    tabs: ["01 // AIP & Ontology", "02 // Governance & FinOps"],
    globe: ["ONTOLOGY_CORE // ACTIVE", "PALANTIR_AIP // PRODUCTION"],
    searchGroups: {
      offering: "Offering", node: "Ontology node", capability: "Capability", control: "Governance control",
      scenario: "Scenario", preset: "Preset", engagement: "Engagement",
    },
    capacity: ["Active Workspaces", "Governed Pipelines"],
    engagement: "Open engagement terminal",
  },
  workbench: {
    title: "Centillion Labs Ontology & Governance Workbench",
    lineage: [
      { id: "Cloud Lakehouses", kind: "source", parents: [], rate: 1840, fields: { dataset_id: "uuid", catalog: "string", format: "delta", updated_at: "timestamp" } },
      { id: "Pharma Clinical Systems", kind: "source", parents: [], rate: 760, fields: { trial_id: "string", cohort_id: "string", gxp_state: "enum" } },
      { id: "BFSI Risk Graphs", kind: "source", parents: [], rate: 2560, fields: { party_id: "uuid", ledger_ref: "string", risk_band: "enum" } },
      { id: "Telemetry & FinOps", kind: "source", parents: [], rate: 340, fields: { workspace_id: "uuid", account_id: "string", audit_seq: "int64" } },
      { id: "Palantir Foundry", kind: "model", parents: ["Cloud Lakehouses", "Pharma Clinical Systems"], rate: 680, fields: { dataset_id: "uuid", branch: "string", lineage_depth: "int32" } },
      { id: "Enterprise Ontology", kind: "model", parents: ["Pharma Clinical Systems", "BFSI Risk Graphs"], rate: 920, fields: { object_id: "uuid", links: "LinkType[]", markings: "RBAC" } },
      { id: "Governance Policy", kind: "model", parents: ["Cloud Lakehouses", "Telemetry & FinOps"], rate: 160, fields: { policy_id: "uuid", principal: "string", clearance: "string" } },
      { id: "Platform FinOps", kind: "model", parents: ["Telemetry & FinOps"], rate: 210, fields: { workspace_id: "uuid", pillar: "string", status: "enum" } },
      { id: "AIP Logic & Evals", kind: "action", parents: ["Palantir Foundry", "Enterprise Ontology"], rate: 28, fields: { logic_id: "uuid", eval_suite: "string", audit_id: "uuid" } },
      { id: "OSDK", kind: "action", parents: ["Enterprise Ontology"], rate: 12, fields: { app_id: "uuid", action_type: "string", writeback: "boolean" } },
      { id: "Enforce RBAC Quota", kind: "action", parents: ["Governance Policy", "Platform FinOps"], rate: 8, fields: { cluster_id: "uuid", clearance: "string", audit_log: "uuid" } },
    ] satisfies LineageNode[],
    scenarios: [
      { name: "Cold-Chain Constraint", event: "A biologics distribution lane flags an excursion boundary.", action: "ReallocateCohort()", objects: 14200, baseline: [286, 184, 89], target: [78, 139, 98] },
      { name: "Cloud FinOps Guardrail", event: "A distributed Spark workload approaches its budget ceiling.", action: "EnforceRBACQuota()", objects: 6840, baseline: [210, 462, 84], target: [112, 271, 97] },
      { name: "Ontology RBAC Audit", event: "A security marking policy update spans federated workspaces.", action: "VerifyMarkings()", objects: 23510, baseline: [168, 158, 71], target: [92, 142, 99] },
      { name: "Clinical Cohort Triage", event: "A trial protocol update triggers cohort reindexing.", action: "AIP Logic & Evals", objects: 8100, baseline: [380,210,88], target: [125,167,99] },
      { name: "BFSI Risk Triage", event: "Counterparty event volume spikes in the AML review queue.", action: "OSDK", objects: 52000, baseline: [145,340,91], target: [48,278,98] },
      { name: "Data Pipeline Sync", event: "Multisource federation requires reindexing the Vector Store.", action: "SyncOntology()", objects: 32100, baseline: [420,260,92], target: [128,220,99] },
    ],
    scales: [
      { name: "Pilot", topology: "Single workspace / isolated sandbox", rollout: "One domain, sampled source data, manual promotion", gate: "Domain owner signs off on the pilot acceptance suite." },
      { name: "Business unit", topology: "Department workspace / staged production", rollout: "Connected departmental sources, canary rollout", gate: "Meet workload SLOs and validate RBAC with the department steward." },
      { name: "Enterprise", topology: "Federated domains / multi-environment production", rollout: "Phased domain onboarding with a shared governance plane", gate: "Approve cross-domain access, budget ceilings, and rollback rehearsals." },
    ],
    policies: ["Zero-Trust RBAC", "Automated FinOps Guardrails", "Intake Value Gate"],
    presets: [
      { name: "Clinical & BFSI Sync", tab: "ontology", feeds: ["Pharma Clinical Systems", "BFSI Risk Graphs"] },
      { name: "Full Platform Topology", tab: "ontology", feeds: ["Cloud Lakehouses", "Pharma Clinical Systems", "BFSI Risk Graphs", "Telemetry & FinOps"] },
      { name: "Governed Scale-Up", tab: "governance", users: 4200, pipelines: 360, policies: [true, true, true] },
    ],
  },
  blueprintDeliverables: {
    '01': ['Ontology schema, Object types, and Link definitions.', 'Replayable Spark pipelines and time-series synchronization.', 'AIP Logic workflows, AIP Evals, and Vector Store RAG.', 'Workshop and OSDK production apps with full RBAC.'],
    '02': ['Decision-first roadmap tied to live enterprise data.', 'Cloud Lakehouse federation and Data Connection design.', 'Security markings, model risk gates, and eval criteria.', 'Feasibility validation without multi-quarter slideware.'],
    '03': ['Hands-on bootcamp delivery on real domain datasets.', 'Structured co-delivery with internal product teams.', 'Reusable CI/CD templates, branching, and runbooks.', 'Transfer of full technical ownership to client engineers.'],
    '04': ['04 Governance Pillars enforced across business units.', 'Audit of granular Ontology RBAC and security markings.', 'FinOps budget ceilings and pipeline health monitoring.', 'Intake triage and enterprise value-tracking cadence.'],
  },
  profile: {
    name: "Centillion Labs",
    wordmarkDisplay: "CENTILLION",
    roleTag: "CENTILLION LABS // PALANTIR FOUNDRY & AIP PARTNER",
    status: "CENTILLION LABS // GREEN BOOK ARCHITECTURE",
    headline: "Operational intelligence at mission speed.",
    summary:
      "Palantir turns complex, dynamic data into decisive action for organizations that can’t afford to guess—whether coordinating field operations, orchestrating supply chains, or managing critical infrastructure. We help implement Palantir Foundry and Palantir AIP to fuse data, models, and workflows into a single operating picture, enabling scenario planning, constraint-aware decision-making, and auditable outcomes. The result is a living decision platform that adapts to real-world change, empowers frontline teams, and meets the highest standards for security and accountability.",
  },

  nav: [
    { id: "ontology", label: "01 // PALANTIR FOUNDRY & AIP", short: "Overview" },
    { id: "systems", label: "02 // SERVICE PILLARS", short: "Offerings" },
    { id: "verticals", label: "03 // PHARMA, BFSI & ONTOLOGY", short: "Industries" },
    { id: "index", label: "04 // GREEN BOOK MATRIX", short: "Green Book" },
  ],

  verticals: [
    {
      id: "PHARMA",
      tab: "Pharma & Life Sciences",
      layers: ["Workshop · Slate · Contour · OSDK", "Elastic Spark & Time Series pipelines", "Clinical Actions · AIP Logic & Evals", "Foundry Datasets · Object Storage V2 · Vector Store", "Data Connection · HyperAuto · IAM/SSO & Lineage"],
      code: "VERTICAL-01 // PHARMA & LIFE SCIENCES",
      title: "Centillion Labs Pharma & Life Sciences Architecture",
      headline: "GxP-Ready Clinical, R&D & Cold-Chain Intelligence",
      summary:
        "Centillion Labs implements Palantir Foundry and Palantir AIP to unify clinical trial systems, lab telemetry, and cold-chain workflows into a governed Ontology with full GxP audit lineage and RBAC.",

      useCases: [
        {
          name: "Pharma Clinical Systems Ontology",
          architecture:
            "Pharma Clinical Systems → Cloud Lakehouses → Palantir Foundry → Enterprise Ontology",
          impact:
            "Unified trial and cohort state with 100% Audit Lineage & RBAC",
        },
        {
          name: "Pharmacovigilance & Adverse Event AIP",
          architecture:
            "Safety Reports → Vector Store RAG → AIP Logic & Evals → Workshop Review App",
          impact:
            "Constraint-aware safety triage with deterministic approval gates",
        },
        {
          name: "Pharma Cold-Chain Scenario Planning",
          architecture:
            "Time Series Telemetry → Distribution Processing Fabric → Vertex → OSDK",
          impact:
            "Real-time biologics distribution simulation backed by Data Health",
        },
      ],

      metrics: [
        "FOUNDRY LAYERS: 05 DEPLOYED",
        "LINEAGE & RBAC: 100% AUDITED",
        "COMPLIANCE: GxP/HIPAA",
      ],
    },

    {
      id: "BFSI",
      tab: "BFSI (Banking, Financial Services & Insurance)",
      layers: ["Workshop · Slate · Quiver · OSDK", "High-concurrency streaming & branching", "BFSI Risk Actions · AIP Logic & Evals", "Object Storage V2 · Time Series · Vector Store", "Zero-copy federation · Lineage · RBAC Markings"],
      code: "VERTICAL-02 // BFSI (BANKING, FINANCIAL SERVICES & INSURANCE)",
      title: "Centillion Labs BFSI Risk & Ontology Architecture",
      headline:
        "BFSI Risk Graphs, AML Entity Resolution & Auditable AI",
      summary:
        "Centillion Labs fuses payment streams, core banking records, and Cloud Lakehouses into a governed Enterprise Ontology—powering real-time BFSI Risk Graphs and permissioned AIP workflows.",

      useCases: [
        {
          name: "BFSI Risk Graphs & AML Entity Resolution",
          architecture:
            "ISO-20022 Streams → BFSI Risk Graphs → Enterprise Ontology → AIP Logic & Evals",
          impact:
            "Permissioned entity resolution with 100% Audit Lineage & RBAC",
        },
        {
          name: "Governed Underwriting & Credit AIP",
          architecture:
            "Cloud Lakehouses → Enterprise Ontology → AIP Logic & Evals → OSDK",
          impact:
            "Traceable credit memos grounded in Ontology security markings",
        },
        {
          name: "Policy & Claims Triage Automation",
          architecture:
            "Claims Documents → Vector Store RAG → Workshop → Audit Logs",
          impact:
            "Auditable human-in-the-loop claims review across business units",
        },
      ],

      metrics: [
        "CORE MODULES: 10 INTEGRATED",
        "GOVERNANCE: 04 PILLARS",
        "LINEAGE & RBAC: 100% AUDITED",
      ],
    },

    {
      id: "ONTOLOGY_CORE",
      tab: "Semantic & Kinetic Ontology",
      layers: ["01 Client Layer UI / OSDK", "02 Distribution Processing Fabric", "03 Application Logic Framework", "04 Unified Data Management & Vector Store", "05 External Integrations & Governance"],
      code: "VERTICAL-03 // PALANTIR GREEN BOOK ONTOLOGY",
      title: "Palantir Foundry 5-Layer Stack & Ontology",
      headline:
        "Semantic & Kinetic Ontology: Data, Logic, Action, Security",
      summary:
        "Centillion Labs follows the Palantir Green Book to unify Data, Logic, Action, and Security across all five Foundry layers and 10 core modules, supporting enterprise decision-making as conditions change.",

      useCases: [
        {
          name: "5-Layer Foundry & AIP Architecture",
          architecture:
            "Cloud Lakehouses → Palantir Foundry → Enterprise Ontology → OSDK",
          impact:
            "05 Foundry Layers and 10 Core Modules unified with 100% Audit Lineage & RBAC",
        },
      ],

      metrics: [
        "FOUNDRY LAYERS: 05",
        "CORE MODULES: 10",
        "LINEAGE & RBAC: 100%",
      ],
    },
  ],

  ontology: [
    {
      id: "01",
      object: "FOUNDRY & AIP DEPLOYMENT",
      action: "Pillar 01 // Execution",
      targetSystem: "OFFERING-01",
      summary:
        "Centillion Labs deploys Palantir Foundry and Palantir AIP in production, building Semantic & Kinetic Ontologies, Spark pipelines, Workshop apps, and OSDK frontends.",
      metrics: [
        "FOUNDRY LAYERS: 05",
        "CORE MODULES: 10",
      ],
    },

    {
      id: "02",
      object: "DATA & AI STRATEGY",
      action: "Pillar 02 // Roadmaps",
      targetSystem: "OFFERING-02",
      summary:
        "Centillion Labs aligns Cloud Lakehouses and Ontology strategy with measurable operational decisions—validating feasibility against live enterprise data.",
      metrics: [
        "ONTOLOGY: DATA · LOGIC",
        "STRATEGY: EXECUTION-READY",
      ],
    },

    {
      id: "03",
      object: "PLATFORM ENABLEMENT",
      action: "Pillar 03 // Acceleration",
      targetSystem: "OFFERING-03",
      summary:
        "Centillion Labs pairs hands-on bootcamp delivery with a structured engineering handover so internal teams own and scale Palantir Foundry and Palantir AIP independently.",
      metrics: [
        "TRANSFER: INTERNALIZED",
        "APPS: WORKSHOP & OSDK",
      ],
    },

    {
      id: "04",
      object: "PALANTIR GOVERNANCE",
      action: "Pillar 04 // Guardrails",
      targetSystem: "OFFERING-04",
      summary:
        "Centillion Labs enforces the four governance pillars: Ontology security markings, branching and Data Lineage, AIP Logic and AIP Evals, and FinOps guardrails.",
      metrics: [
        "GOVERNANCE PILLARS: 04",
        "AUDIT & RBAC: 100%",
      ],
    },
  ],

  projects: [
    {
      id: "01",
      code: "CENTILLION LABS // 01 — FOUNDRY & AIP",
      title: "Foundry & AIP Deployment",
      category: "5-LAYER GREEN BOOK & ONTOLOGY ENGINEERING",
      status: "PRODUCTION",
      description:
        "Centillion Labs deploys Palantir Foundry and Palantir AIP from bootcamp to production across Pharma Clinical Systems and BFSI Risk Graphs, uniting Data, Logic, Action, and Security.",

      tech: [
        "Palantir Foundry",
        "Enterprise Ontology",
        "AIP Logic & Evals",
        "OSDK",
        "Workshop & Slate",
      ],

      architectureFlow: [
        "CLOUD LAKEHOUSES",
        "PALANTIR FOUNDRY",
        "ENTERPRISE ONTOLOGY",
        "AIP LOGIC & OSDK",
      ],
    },

    {
      id: "02",
      code: "CENTILLION LABS // 02 — DATA & AI STRATEGY",
      title: "Data & AI Strategy",
      category: "DECISION ROADMAPS & CLOUD LAKEHOUSES",
      status: "PRODUCTION",
      description:
        "Centillion Labs pinpoints high-leverage operational decisions across Cloud Lakehouses, Pharma Clinical Systems, and BFSI Risk Graphs—replacing slideware with validated execution plans.",

      tech: [
        "Cloud Lakehouses",
        "Semantic Ontology",
        "Data Connection",
        "HyperAuto",
        "Contour & Quiver",
      ],

      architectureFlow: [
        "SOURCE DISCOVERY",
        "FEASIBILITY & ONTOLOGY",
        "AIP EVAL CRITERIA",
        "EXECUTION ROADMAP",
      ],
    },

    {
      id: "03",
      code: "CENTILLION LABS // 03 — ENABLEMENT",
      title: "Platform Enablement & Acceleration",
      category: "CO-DELIVERY & ENGINEERING HANDOVER",
      status: "ACTIVE",
      description:
        "Centillion Labs works alongside your engineering teams to accelerate adoption of Palantir Foundry and Palantir AIP, from initial bootcamps to independent ownership of OSDK apps and pipelines across teams.",

      tech: [
        "Data Pipelines & Time Series",
        "Vertex Simulation",
        "Workshop Studios",
        "OSDK Development",
        "Engineering Handover",
      ],

      architectureFlow: [
        "BOOTCAMP CO-DELIVERY",
        "BRANCH & PIPELINE CI/CD",
        "PRODUCTION LAUNCH",
        "INTERNAL OWNERSHIP",
      ],
    },

    {
      id: "04",
      code: "CENTILLION LABS // 04 — GOVERNANCE",
      title: "Palantir Platform Governance",
      category: "04 GOVERNANCE PILLARS & 100% LINEAGE",
      status: "ENFORCED",
      description:
        "Centillion Labs establishes the guardrails required to scale Palantir Foundry and Palantir AIP enterprise-wide: granular RBAC and security markings, Data Lineage, AIP Logic and AIP Evals, and FinOps.",

      tech: [
        "100% Audit Lineage & RBAC",
        "AIP Logic & Evals",
        "Data Health SLAs",
        "Vector Store RAG",
        "FinOps & Intake",
      ],

      architectureFlow: [
        "IAM/SSO & MARKINGS",
        "DATA LINEAGE & HEALTH",
        "AIP EVALS & GUARDRAILS",
        "FINOPS & VALUE AUDIT",
      ],
    },
  ],

  skills: [
    {
      "domain": "01 // 01 CLIENT LAYER UI / OSDK",
      "items": [
        {
          "name": "Workshop",
          "scope": 2,
          "impact": "Build low-code operational apps wired directly to Ontology Objects and Actions."
        },
        {
          "name": "Slate",
          "scope": 2,
          "impact": "Deliver custom HTML, CSS, and TypeScript portals inside Foundry's zero-trust perimeter."
        },
        {
          "name": "Contour",
          "scope": 2,
          "impact": "Slice cohorts and explore datasets with billions of rows using no-code tools and upstream lineage."
        },
        {
          "name": "Quiver",
          "scope": 2,
          "impact": "Analyze linked object sets and time-series signals on interactive visual canvases."
        },
        {
          "name": "Vertex",
          "scope": 2,
          "impact": "Simulate cascading network disruptions across supply chains and BFSI Risk Graphs."
        },
        {
          "name": "OSDK",
          "scope": 2,
          "impact": "Use the Ontology SDK (OSDK) to expose typed objects, links, and actions to external React and Python apps."
        }
      ]
    },
    {
      "domain": "02 // 02 PROCESSING FABRIC",
      "items": [
        {
          "name": "Distribution Processing Fabric",
          "impact": "Scale Spark cloud compute across batch transforms and low-latency streaming pipelines."
        },
        {
          "name": "Data Pipelines & Time Series",
          "scope": 3,
          "impact": "Version PySpark and SQL transforms alongside high-frequency time-series synchronization."
        },
        {
          "name": "Dataset Branching & CI/CD",
          "scope": 3,
          "impact": "Isolate schema evolution in Git-backed branches with automated quality gates."
        },
        {
          "name": "Model Runners & Compute",
          "impact": "Run containerized forecasting and constraint optimization inside managed compute modules."
        }
      ]
    },
    {
      "domain": "03 // 03 APPLICATION LOGIC FRAMEWORK",
      "items": [
        {
          "name": "Ontology",
          "scope": 4,
          "impact": "Unify Data, Logic, Action, and Security into a living digital twin of the enterprise."
        },
        {
          "name": "Semantic & Kinetic Ontology",
          "scope": 4,
          "impact": "Bind structured business entities and relationships to validated transactional Actions."
        },
        {
          "name": "AIP Logic & Evals",
          "scope": 4,
          "impact": "Gate deterministic LLM workflows with regression suites in AIP Evals and Ontology permissions."
        },
        {
          "name": "TypeScript & Python Functions",
          "impact": "Execute strongly typed domain logic directly on Ontology Objects and Scenarios."
        }
      ]
    },
    {
      "domain": "04 // 04 DATA MANAGEMENT & VECTOR STORE",
      "items": [
        {
          "name": "Unified Data Management & Vector Store",
          "impact": "Consolidate versioned Foundry Datasets, Object Storage V2, and Vector Store RAG memory."
        },
        {
          "name": "Object Storage V2",
          "scope": 3,
          "impact": "Serve low-latency, indexed Ontology reads and transactional write-back at enterprise scale."
        },
        {
          "name": "Vector Store RAG",
          "scope": 4,
          "impact": "Retrieve document embeddings filtered strictly by user entitlements and security markings."
        },
        {
          "name": "Audit & Interaction Logs",
          "scope": 5,
          "impact": "Capture 100% Audit Lineage & RBAC provenance across every model, action, and operator."
        }
      ]
    },
    {
      "domain": "05 // 05 INTEGRATIONS & GOVERNANCE",
      "items": [
        {
          "name": "External Integrations & Governance",
          "scope": 5,
          "impact": "Enforce IAM/SSO federation, Data Lineage, Data Health checks, and Developer Console access."
        },
        {
          "name": "Data Connection",
          "scope": 3,
          "impact": "Federate Cloud Lakehouses via Virtual Tables or managed incremental synchronization."
        },
        {
          "name": "HyperAuto",
          "scope": 3,
          "impact": "Synthesize production pipelines and Ontology mappings automatically from relational schemas."
        },
        {
          "name": "Data Governance & Markings",
          "scope": 5,
          "impact": "Apply Mandatory Access Controls, row-level markings, and FinOps guardrails for Spark and LLMs."
        }
      ]
    },
    {
      "domain": "06 // INDUSTRY VERTICALS",
      "items": [
        {
          "name": "Pharma Clinical Systems",
          "scope": 0,
          "impact": "Harmonize trial repositories, lab biomarkers, and batch release under GxP/HIPAA lineage."
        },
        {
          "name": "Pharmacovigilance Triage",
          "scope": 0,
          "impact": "Route safety signal detection through auditable AIP Logic & Evals workflows."
        },
        {
          "name": "Cold-Chain Logistics Ontology",
          "scope": 0,
          "impact": "Monitor distribution lanes while running what-if simulations in Vertex to evaluate ways to mitigate constraints."
        },
        {
          "name": "BFSI Risk Graphs",
          "scope": 1,
          "impact": "Connect ISO-20022 streams and counterparty networks for real-time AML/KYC resolution."
        },
        {
          "name": "Credit & Claims AIP",
          "scope": 1,
          "impact": "Automate underwriting memos and claims routing inside zero-trust security boundaries."
        },
        {
          "name": "Cloud Lakehouses",
          "scope": 3,
          "impact": "Unify Snowflake, Databricks, and object stores into Palantir Foundry without creating more data silos."
        }
      ]
    },
    {
      "domain": "07 // CENTILLION LABS SERVICE PILLARS",
      "items": [
        {
          "name": "Foundry & AIP Deployment",
          "scope": 2,
          "impact": "Deliver end-to-end Ontology pipelines, AIP Logic workflows, AIP Evals, and apps built with Workshop and OSDK."
        },
        {
          "name": "Data & AI Strategy",
          "scope": 4,
          "impact": "Validate feasibility on live enterprise data with execution-ready architecture roadmaps."
        },
        {
          "name": "Platform Enablement & Acceleration",
          "scope": 3,
          "impact": "Co-deliver production workflows while transferring runbooks and full team ownership."
        },
        {
          "name": "Palantir Platform Governance",
          "scope": 5,
          "impact": "Establish the four governance pillars, 100% Audit Lineage & RBAC, and FinOps controls."
        }
      ]
    }
  ],

  credentials: [
    "CENTILLION LABS EXECUTION // Operational intelligence at mission speed across 05 Foundry Layers & 10 Core Modules",

    "PALANTIR GREEN BOOK ONTOLOGY // Unifying Data, Logic, Action, and Security for Pharma Clinical Systems & BFSI Risk Graphs",

    "BOOTCAMP TO PRODUCTION // Rapid co-delivery and handover across Foundry & AIP Deployment, Strategy, Enablement, and Governance",

    "CENTILLION LABS GOVERNANCE // Enforcing 04 Governance Pillars with 100% Audit Lineage & RBAC and FinOps controls",
  ],

  contact: {
    heading: "START AN ENGAGEMENT WITH CENTILLION LABS",
    subheading:
      "Take Palantir Foundry and Palantir AIP from initial plans to production with Centillion Labs architects.",
    email: "connect@centillionlabs.com",
    github: "github.com",
    linkedin: "",
  },
};

export const layers = [
  'Client Layer UI / OSDK',
  'Distribution Processing Fabric',
  'Application Logic Framework',
  'Unified Data Management & Vector Store',
  'External Integrations & Governance',
];

export const scopes = [
  { name: siteData.verticals[0].tab, projects: ['01','03'], integration: siteData.verticals[0].layers[4],
    governance: 'Enforce GxP validation, HIPAA consent boundaries, restricted markings, and 100% Audit Lineage & RBAC.',
    goal: 'Trace Pharma Clinical Systems through Enterprise Ontology to approved AIP triage actions.' },
  { name: 'BFSI', projects: ['01','04'], integration: siteData.verticals[1].layers[4],
    governance: 'Enforce BFSI Risk Graphs access controls, SR 11-7 AIP Evals traceability, and RBAC separation.',
    goal: 'Resolve AML/KYC counterparty graphs and automate auditable credit and claims actions.' },
  { name: 'Semantic & Kinetic Ontology', projects: ['01','02'], integration: '05 Foundry Layers · 10 Core Modules · Data, Logic, Action, Security.',
    governance: 'Bind Ontology Objects, Links, and Actions to Mandatory Access Controls and branching lineage.',
    goal: 'Model enterprise entities in Palantir Foundry and expose typed OSDK and Workshop apps.' },
  { name: 'Cloud Lakehouses & Pipelines', projects: ['02','03'], integration: 'Cloud Lakehouses, Data Connection Virtual Tables, HyperAuto, and Time Series.',
    governance: 'Define domain data contracts, Data Health checks, and branch-governed PySpark CI/CD.',
    goal: 'Federate or ingest hybrid Cloud Lakehouses into Object Storage V2 without duplication.' },
  { name: 'AIP Logic, Evals & Vector Store', projects: ['01','04'], integration: 'Vector Store RAG embeddings, AIP Logic functions, and automated AIP Evals.',
    governance: 'Restrict retrieval by user entitlements, validate eval suites, and log every LLM decision.',
    goal: 'Ship deterministic AI agents subject to Ontology permissions and human review gates.' },
  { name: 'Palantir Platform Governance', projects: ['04','03'], integration: 'IAM/SSO, Data Lineage, Developer Console, and FinOps usage telemetry.',
    governance: 'Apply the four governance pillars: RBAC markings, branching standards, AIP Evals, and FinOps.',
    goal: 'Scale Palantir Foundry and Palantir AIP enterprise-wide with 100% Audit Lineage & RBAC.' },
];

export interface LineageNode {
  id: string;
  kind: 'source' | 'model' | 'action';
  parents: string[];
  fields: Record<string, string | undefined>;
  rate: number;
}

function branch(left: string, right: string, model: string, key: string, action: string): LineageNode[] {
  return [
    {id:left, kind:'source', parents:[], rate:1460, fields:{[key]:'string', event_at:'timestamp'}},
    {id:right, kind:'source', parents:[], rate:720, fields:{[key]:'string', revision:'int64'}},
    {id:model, kind:'model', parents:[left,right], rate:420, fields:{[key]:'string', source_refs:'string[]', rbac_state:'enum'}},
    {id:action, kind:'action', parents:[model], rate:32, fields:{[key]:'string', reviewer_id:'uuid', decision:'enum'}},
  ];
}

const { lineage } = siteData.workbench;
export const architectures = [
  { name:'Enterprise overview', nodes:lineage, scenario:0, scope:5, flow:'Cloud Lakehouses → Palantir Foundry → Enterprise Ontology → OSDK' },
  { name:'Pharma clinical pipeline', scenario:3, scope:0, flow:siteData.verticals[0].useCases[0].architecture,
    nodes:[...branch('Pharma Clinical Systems','Cloud Lakehouses','Palantir Foundry','trial_id','AIP Logic & Evals'),
      ...branch('Lab Biomarkers','GxP Consent Logs','Enterprise Ontology','subject_ref','OSDK')] },
  { name:'BFSI risk graphs', scenario:4, scope:1, flow:siteData.verticals[1].useCases[0].architecture,
    nodes:[...branch('BFSI Risk Graphs','ISO-20022 Streams','Enterprise Ontology','party_id','AIP Logic & Evals'),
      ...branch('Cloud Lakehouses','AML Alert History','Palantir Foundry','account_ref','OSDK')] },
  { name:'Green Book 5-Layer sync', scenario:5, scope:2, flow:siteData.verticals[2].useCases[0].architecture,
    nodes:[...branch('Cloud Lakehouses','HyperAuto','Palantir Foundry','dataset_id','AIP Logic & Evals'),
      ...branch('Vector Store RAG','Data Connection','Enterprise Ontology','object_id','OSDK')] },
  { name:'Governance & FinOps RBAC', scenario:1, scope:5, flow:'IAM/SSO + FinOps Telemetry → Governance Policy → 100% Audit Lineage & RBAC',
    nodes:[...branch('IAM / SSO Directory','Telemetry & FinOps','Governance Policy','principal_id','Enforce RBAC Quota'),
      ...branch('Audit & Lineage Logs','Data Health Checks','Palantir Foundry','workspace_id','AIP Logic & Evals')] },
];
