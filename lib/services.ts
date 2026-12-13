const catalog = [
  {
    heading: "AI agents & knowledge",
    image: "graph",
    items: [
      {
        id: "agents",
        product: "Agents",
        title: "AI agent engineering",
        description: "Give an agent a defined job, the tools to do it, and clear points to ask a person for help. We build agents that teams can test, compare, and release together.",
        features: [
          "Specialist agents and task delegation",
          "Tool and data integrations",
          "Scheduled runs with approval steps",
          "Versioned evaluation datasets",
          "Draft and release comparisons",
          "Feedback and regression tracking"
        ],
        question: "Is a new version ready to publish?",
        example: "In Captify, authors describe a task, test the draft in chat, and run the same evaluation cases against the published agent. A second person can see where the answers changed before publishing the update."
      },
      {
        id: "agent-context",
        product: "Agent Context",
        title: "Agent context management",
        description: "Define what an agent needs to know for each task. We connect the record a person is viewing to relevant instructions, reference material, and reviewed memories, then test whether the agent uses the right sources.",
        features: [
          "Versioned context definitions",
          "Task scenarios and page flows",
          "Record and document references",
          "Personal and shared memory review",
          "Conflicting memory resolution",
          "Test questions and expected answers"
        ],
        question: "Which plan should the agent cite?",
        example: "A security analyst asks about a finding. In Captify’s Foundry, the team can describe that scenario, link the finding and its remediation plan, and record the answer they expect. Reviewers can use the same question to check a new version of the agent."
      },
      {
        id: "agent-control-plane",
        product: "Agent Control Plane",
        title: "Agent governance & tracking",
        description: "Set limits on what agents can do and what they can spend. We build approval steps into the work and give operators a way to trace requests, tool calls, and costs back to the people and applications involved.",
        features: [
          "Model and tool access policies",
          "Human approval for sensitive actions",
          "Request and tool call tracking",
          "Guardrail activity and blocked requests",
          "Team budgets and model spending limits",
          "Token usage and cost per agent"
        ],
        question: "Who ran the agent, and what did it cost?",
        example: "When spending rises, operators can compare agents in Captify’s Agent Control Plane. They can open a request to check the user, model, token count, cost, and policy checks, then adjust model access or the team’s spending limit."
      },
      {
        id: "ontology",
        product: "Ontology",
        title: "Ontology & knowledge graphs",
        description: "Give agents a shared vocabulary across applications. We model concepts, fields, and relationships in a knowledge graph so an agent can follow a question from a business term to the right data and tool.",
        features: [
          "Domain concepts and synonyms",
          "Shared properties and value mappings",
          "Cross-application knowledge graphs",
          "Human review of suggested mappings",
          "Graph search and path finding",
          "Versioned vocabulary releases"
        ],
        question: "How does an agent know what “assigned” means?",
        example: "In Captify, a data steward maps a Tracker item to the shared concept of a work item and its assignee field to a person. People can explore those links visually. Agents can follow the same published graph to find the field and the tool that reads it."
      },
    ],
  },
  {
    heading: "Document intelligence",
    image: "scan",
    items: [
      {
        id: "spaces",
        product: "Spaces",
        title: "RAG with full context",
        description: "We build retrieval-augmented generation (RAG) systems that search the documents a person can access. Agents can read related passages, inspect tables, and bring the relevant figures into an answer with citations.",
        features: [
          "Search by meaning across document collections",
          "Access checks on source material",
          "Passages with links to the original document",
          "Tables, charts, and figures in context",
          "Numbered source citations",
          "Explicit gaps when evidence is missing"
        ],
        question: "Which returns qualify for a refund?",
        example: "A support agent searches the policies in Spaces. The main policy sets a 30-day window, but a table in the appendix excludes custom orders. The agent cites both sources so the reviewer can check the rule and its exception."
      },
      {
        id: "documents",
        product: "Documents",
        title: "OCR & document extraction",
        description: "Turn scanned files into records that agents can search and people can verify. We use optical character recognition (OCR) to read text in scans and images, then preserve the page, table, and figure each detail came from.",
        features: [
          "OCR for scanned PDFs and photos",
          "Text recognition inside images",
          "Document sections and page references",
          "Table rows and cells",
          "Original page previews",
          "Field extraction across a collection"
        ],
        question: "Can an agent read a scanned invoice?",
        example: "Documents reads the scanned page and separates the line items into table cells. In Spaces, a team can define fields such as invoice number and total, compare them across files, and open the original page to check a value."
      },
      {
        id: "image-context",
        product: "Image Context",
        title: "Image context & visual search",
        description: "Make the information in charts, diagrams, and illustrations available to agents. We index each image description alongside the surrounding text and keep the original figure available for inspection.",
        features: [
          "AI descriptions of figures and diagrams",
          "Labels and text inside pictures",
          "Figure links to source passages",
          "Chart data as queryable tables",
          "Image previews in cited answers",
          "Reviewer corrections to captions"
        ],
        question: "What does the chart add to the report?",
        example: "A quarterly report mentions a spike in returns without naming the month. The Spaces agent finds the chart alongside that passage, reads the monthly values, and includes the figure with its answer. The reader can compare the result with the original."
      },
      {
        id: "collaborations",
        product: "Collaborations",
        title: "Agent-assisted collaboration",
        description: "Bring people and agents into the same document. We build live editing, comments, and version history into the review process so an agent can help with a selected passage or the whole draft while people control the edits.",
        features: [
          "Live document coauthoring",
          "Comments and version restoration",
          "Agent drafting and revision suggestions",
          "Selection or full-document context",
          "Review of extracted text, tables, and captions",
          "Document and folder sharing controls"
        ],
        question: "How do reviewers correct a shared source?",
        example: "Two reviewers open a scanned policy in Collaborations. One corrects a misread deadline in the extracted text. The other adds a comment and asks the agent to summarize the corrected wording. They can compare saved versions and restore an earlier one."
      },
    ],
  },
  {
    heading: "Connected operations",
    image: "wave",
    items: [
      {
        id: "support",
        product: "Support",
        title: "Agent-assisted support",
        description: "Turn a customer report into a ticket the delivery team can act on. We connect support agents to help topics, ticket history, and project tracking so staff can work from the same record.",
        features: [
          "Ticket drafts from descriptions and files",
          "Help topic lookup",
          "Shared ticket and issue records",
          "Routing and assignment",
          "Status updates and notes",
          "Approval before agent changes"
        ],
        question: "Can support and engineering share one ticket?",
        example: "A user reports that a CSV export drops a column. The Support agent drafts a ticket for the user to check. Filing the ticket creates an issue in Tracker, where engineers can read the same description and follow the conversation."
      },
      {
        id: "tracker",
        product: "Tracker",
        title: "Agentic project tracking",
        description: "Turn project goals into an editable backlog. We build agents that use the active project, issue history, and team assignments to propose work, plan sprints, and explain what changed.",
        features: [
          "Planning from goals and documents",
          "Epic and task generation",
          "Sprint planning and updates",
          "Recurring work schedules",
          "Agent proposals for human review",
          "Work history for timekeeping"
        ],
        question: "What should the team do about the reported issue?",
        example: "The Tracker agent reads the issue and its latest comments. It can propose a fix for the missing CSV column and a test to catch it next time. The proposal stays attached to the item, with its owner and status unchanged until the team decides what to do."
      },
      {
        id: "workbench",
        product: "Workbench",
        title: "Engineering delivery & QA",
        description: "Give engineers a clear view of what stands between a proposed change and release. We connect agents to pull request discussions, dependencies across repositories, test results, and QA sign-off.",
        features: [
          "Cross-repository dependency mapping",
          "Merge sequencing",
          "Pull request and discussion summaries",
          "Test cases and QA findings",
          "Sign-off tied to a specific revision",
          "Delivery and contribution reports"
        ],
        question: "What’s holding up the fix?",
        example: "A developer includes the Tracker key in a branch name. Workbench surfaces that link in the developer’s activity. Its agent can explain why the pull request is waiting, which change must merge first, and whether QA tested the latest revision."
      },
      {
        id: "timekeeping",
        product: "Timekeeping",
        title: "Accounting & compliance",
        description: "Connect agent-assisted timekeeping to contract accounting. Agents help employees reconstruct their week from project activity. We build the certification, approval, and correction workflows that finance teams use to verify labor charges.",
        features: [
          "Agent-assisted time entry by contract",
          "Weekly timesheet certification",
          "Independent supervisor approval",
          "Corrections with an audit history",
          "Period close and reopening",
          "QuickBooks Desktop export"
        ],
        question: "Which hours are ready for accounting?",
        example: "The Timekeeping agent finds the Tracker items an employee worked on during the week. The employee supplies the hours, checks the contract and task, and certifies the timesheet. A supervisor reviews it before operations exports approved time for QuickBooks Desktop."
      },
    ],
  },
  {
    heading: "Data, engineering & risk",
    image: "layers",
    items: [
      {
        id: "schema-designer",
        product: "Schema Designer",
        title: "Workflow modernization",
        description: "Move spreadsheet and email approvals into a shared workflow. We use AI to draft a schema from existing records, then connect the forms, permissions, and review steps that govern each change.",
        features: [
          "AI-assisted schema drafting",
          "Shared fields and relationships",
          "Record forms and validation",
          "Role and field permissions",
          "Versioned approval workflows",
          "Schema history and restoration"
        ],
        question: "How does a spreadsheet become a workflow?",
        example: "A designer can use a CSV and a short description to draft a record type. They review the fields, set permissions, and attach a versioned workflow. A work request can then require a reviewer’s explanation before it goes back to the author."
      },
      {
        id: "foundry",
        product: "Foundry",
        title: "Data & decision governance",
        description: "Give teams a shared definition of their data and a record of decisions made with it. We connect source records, approved actions, and outcomes across applications.",
        features: [
          "Data product design and publishing",
          "Shared ontologies and field mappings",
          "Versioned data transformations",
          "Steward review and approval",
          "Links to source records",
          "Decision and outcome history"
        ],
        question: "Did an approved change actually take effect?",
        example: "A data steward reviews and enables a specific version of an action. Foundry then records who made each decision and which records it affects. The application reports the result separately, so reviewers can see whether an approved change went through."
      },
      {
        id: "bom-manager",
        product: "BOM Manager",
        title: "BOM & change analysis",
        description: "Help engineering teams understand how a product changed between releases. We turn bills of materials into navigable assemblies and trace each part back to where it is used.",
        features: [
          "Bill of materials (BOM) imports",
          "Baseline file management",
          "Multi-level assembly trees",
          "Where-used analysis",
          "Side-by-side baseline comparison",
          "Added, removed, and modified rows"
        ],
        question: "Which assemblies does a revision affect?",
        example: "Engineers choose two baselines and compare the parts at each position in the assembly. BOM Manager highlights quantity changes, additions, and removals. Engineers can also start at a part and trace it up through its parent assemblies."
      },
      {
        id: "cyber",
        product: "Cyber",
        title: "Cybersecurity & compliance",
        description: "Connect security findings to the people responsible for addressing them. We build workflows that keep assessment procedures, remediation plans, and supporting evidence together.",
        features: [
          "AWS Security Hub integration",
          "NIST control assessment workflows",
          "Evidence collection and citation",
          "AI-assisted remediation planning",
          "Plans of action and milestones (POA&M)",
          "Verification and reviewer sign-off"
        ],
        question: "What evidence supports this assessment?",
        example: "A control owner selects an assessment procedure, cites observations, and submits the result for review. Cyber keeps the supporting evidence with the assessment so a reviewer can check the basis for the decision and follow any open remediation work."
      },
    ],
  },
] as const;

type Service = typeof catalog[number]["items"][number];
export type ProductId = Service["id"];
type NumberedService = Service & { number: string };

let position = 0;
export const serviceGroups = catalog.map(({ heading, image, items }) => ({
  heading,
  image,
  items: items.map((item): NumberedService => ({
    ...item,
    number: String(++position).padStart(2, "0"),
  })),
}));
export const services = serviceGroups.flatMap(group => group.items);
