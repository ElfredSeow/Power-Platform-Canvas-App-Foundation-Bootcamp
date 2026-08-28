import { SlideDeck } from "@/types/slides";
import receiptTrackerApp from "@/assets/receipt-tracker-app.png";
import powerPlatformOverview from "@/assets/power-platform-overview.png";
import powerAppsStudio from "@/assets/power-apps-studio.png";
import canvasAppExample from "@/assets/canvas-app-example.png";
import modelDrivenAppExample from "@/assets/model-driven-app-example.png";
import connectorsGallery from "@/assets/connectors-gallery.png";
import environmentsOverview from "@/assets/environments-overview.png";
import copilotStudioOverview from "@/assets/copilot-studio-overview.png";
import powerPlatformSummary from "@/assets/overview/power-platform-summary.png";
import powerAutomateOverview from "@/assets/overview/power-automate-overview.png";
import powerBiOverview from "@/assets/overview/power-bi-overview.png";
import powerPlatformDataFlow from "@/assets/overview/power-platform-data-flow.png";
import powerAppsExamplesImg from "@/assets/overview/power-apps-examples.png";

// New PDF-sourced images
import agendaSlide from "@/assets/overview/agenda-timeline.png";
import targetAudienceSlide from "@/assets/overview/page_3.jpg";
import platformForAllMakers from "@/assets/overview/page_7.jpg";
import whatArePowerApps from "@/assets/overview/page_9.jpg";
import howPowerAppsWork from "@/assets/overview/page_11.jpg";
import powerAppsExamples from "@/assets/overview/page_13.jpg";
import placesToAccessPowerApps from "@/assets/overview/places-to-access-power-apps.png";
import powerFxFunctions from "@/assets/overview/page_31.jpg";
import powerFxFormulasRef from "@/assets/overview/power-fx-formulas.png";
import typesPowerFxFormulas from "@/assets/overview/page_34.jpg";
import variablesSlide from "@/assets/overview/page_36.jpg";
import dataTypesSlide from "@/assets/overview/page_37.jpg";
import whyDataTypes from "@/assets/overview/data-types.png";
import savingVsPublishing from "@/assets/overview/page_40.jpg";
import savingVsPublishingNew from "@/assets/overview/saving-vs-publishing.png";
import sharingTheApp from "@/assets/overview/page_43.jpg";
import copilotInPowerApps from "@/assets/overview/page_46.jpg";
import dataverseSlide from "@/assets/overview/page_48.jpg";
import dataverseFeatures from "@/assets/overview/page_49.jpg";

export const overviewDeck: SlideDeck = {
  id: "overview",
  title: "Power Platform Bootcamp Overview",
  description: "Introduction to Microsoft Power Platform for Business Users",
  slides: [
    // 1. Welcome
    {
      id: "overview-1",
      title: "Welcome to Power Platform Bootcamp",
      subtitle: "Your journey to becoming a citizen developer starts here",
      steps: [
        {
          stepNumber: 1,
          instruction: "This bootcamp will teach you how to build business applications without writing traditional code using Microsoft Power Platform.",
        },
        {
          stepNumber: 2,
          instruction: "By the end of this training, you will have built a fully functional Receipt Tracker App from scratch.",
        },
      ],
      notes: "No prior programming experience is required. This course is designed for business users.",
    },
    // 2. Agenda (NEW)
    {
      id: "overview-2",
      title: "Agenda",
      subtitle: "Training schedule for today",
      steps: [
        {
          stepNumber: 1,
          instruction: "Here is the schedule for today's bootcamp session, covering Power Platform Overview, Power Apps deep-dive, and hands-on exercises.",
          imagePlaceholder: "Training agenda schedule",
          imageSrc: agendaSlide,
        },
      ],
    },
    // 3. Target Audience & Objectives (NEW)
    {
      id: "overview-3",
      title: "Target Audience & Objectives",
      subtitle: "Who this training is for and what you'll learn",
      steps: [
        {
          stepNumber: 1,
          instruction: "This training is for people new to Power Platform and creating applications, with basic knowledge of Microsoft 365 apps like PowerPoint, Teams & Excel.",
          imagePlaceholder: "Target audience and objectives",
          imageSrc: targetAudienceSlide,
        },
        {
          stepNumber: 2,
          instruction: "Objectives: Gain a foundational understanding of Power Apps, Power Automate, and Power BI. Learn to create low-code applications, automate processes, and analyse data. Attempt hands-on exercises to solve real-world business challenges.",
        },
      ],
    },
    // 4. What is Microsoft Power Platform? (existing)
    {
      id: "overview-4",
      title: "What is Microsoft Power Platform?",
      subtitle: "A suite of low-code tools for business productivity",
      steps: [
        {
          stepNumber: 1,
          instruction: "Power Platform is a rapid application development platform that helps citizen developers with limited coding abilities to innovate and build new solutions faster — in a low-code environment that feels like PowerPoint and Excel.",
          imagePlaceholder: "Power Platform components diagram",
          imageSrc: powerPlatformOverview,
          hotspots: [
            { id: "pp-1", x: 5, y: 47, label: "Power Apps", description: "Build custom business apps for web and mobile without coding" },
            { id: "pp-2", x: 23, y: 47, label: "Power Automate", description: "Automate workflows and processes between apps and services" },
            { id: "pp-3", x: 41, y: 47, label: "Copilot Studio", description: "Build intelligent AI-powered chatbots" },
            { id: "pp-4", x: 59, y: 47, label: "Power Pages", description: "Create external-facing websites" },
            { id: "pp-5", x: 77, y: 47, label: "Power BI", description: "Analyze data and share business analytics insights" },
            { id: "pp-6", x: 17, y: 80, label: "Data Connectors", description: "Pre-built connections to 400+ data sources" },
            { id: "pp-7", x: 35, y: 80, label: "AI Builder", description: "Add AI capabilities to your apps and flows" },
            { id: "pp-8", x: 53, y: 80, label: "Microsoft Dataverse", description: "Secure, scalable cloud database for your data" },
            { id: "pp-9", x: 71, y: 80, label: "Power Fx", description: "Excel-like formula language for Power Platform" },
          ],
        },
      ],
    },
    // 5. Why Low-Code Development? (existing, enhanced)
    {
      id: "overview-5",
      title: "Why Low-Code Development?",
      subtitle: "Empowering business users to solve their own problems",
      steps: [
        {
          stepNumber: 1,
          instruction: "750 million new apps need to be built by 2025. Power Platform has 33 million monthly active users and delivers a 25% reduction in time to complete tasks.",
        },
        {
          stepNumber: 2,
          instruction: "75% of new applications will be built on Low-Code platforms. Power Platform is used by 97% of Fortune 500 companies.",
        },
        {
          stepNumber: 3,
          instruction: "Business users understand their processes best. Low-code tools let them create solutions without waiting for IT, enabling faster digital transformation.",
        },
      ],
    },
    // 6. A Platform For All Makers (NEW)
    {
      id: "overview-6",
      title: "A Platform For All Makers",
      subtitle: "Citizen Developer, IT Administrator, Professional Developer",
      steps: [
        {
          stepNumber: 1,
          instruction: "Power Platform serves all maker types — from Citizen Developers who build apps with drag-and-drop, to IT Administrators who manage governance, to Professional Developers who extend with code.",
          imagePlaceholder: "Platform for all makers diagram",
          imageSrc: platformForAllMakers,
        },
        {
          stepNumber: 2,
          instruction: "Citizen Developers: Build apps fast with point-and-click design. IT Administrators: One admin center for governance and security. Professional Developers: Full ALM with Visual Studio, DevOps, and Power Apps CLI.",
        },
      ],
    },
    // 7. Introduction to Power Apps (existing, video placeholder REMOVED)
    {
      id: "overview-7",
      title: "Introduction to Power Apps",
      subtitle: "Build custom business apps with drag-and-drop simplicity",
      steps: [
        {
          stepNumber: 1,
          instruction: "Power Apps lets you build custom apps that connect to your business data stored in SharePoint, Excel, SQL Server, and 400+ other data sources.",
          imagePlaceholder: "Power Apps Studio interface",
          imageSrc: powerAppsStudio,
          hotspots: [
            { id: "pa-1", x: 10, y: 50, label: "Tree View", description: "Shows all screens and controls in your app" },
            { id: "pa-2", x: 50, y: 50, label: "Canvas", description: "The main design area where you build your app" },
            { id: "pa-3", x: 90, y: 50, label: "Properties Pane", description: "Configure settings for selected controls" },
          ],
        },
      ],
    },
    // 8. What are Power Apps? (NEW)
    {
      id: "overview-8",
      title: "What are Power Apps?",
      subtitle: "Applications anyone can build — no coding required",
      steps: [
        {
          stepNumber: 1,
          instruction: "Power Apps are applications that anyone can build for the web and mobile devices — no coding experience required. A drag-and-drop interface lets you add and configure controls like buttons and galleries.",
          imagePlaceholder: "What are Power Apps overview",
          imageSrc: whatArePowerApps,
        },
        {
          stepNumber: 2,
          instruction: "An Excel-like formula bar lets you apply complex rules and logic with real-time results. You can extend Power Apps with customized connections and reusable building blocks.",
        },
        {
          stepNumber: 3,
          instruction: "Use your app via Microsoft Teams, on your phone, or through a web browser.",
        },
      ],
    },
    // 9. Types of Power Apps (existing)
    {
      id: "overview-9",
      title: "Types of Power Apps",
      subtitle: "Canvas Apps vs. Model-Driven Apps vs. Code Apps",
      steps: [
        {
          stepNumber: 1,
          instruction: "Canvas Apps: Start with a blank screen and design pixel-perfect layouts. You have complete control over the user experience with 700+ data source connectors.",
          imagePlaceholder: "Canvas App example",
          imageSrc: canvasAppExample,
          hotspots: [
            { id: "ca-1", x: 50, y: 50, label: "Canvas App", description: "Flexible design with drag-and-drop controls - great for custom layouts" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Model-Driven Apps: Start with your data model and the app UI is generated automatically. Best for complex business processes with relationships.",
          imagePlaceholder: "Model-Driven App example",
          imageSrc: modelDrivenAppExample,
          hotspots: [
            { id: "mda-1", x: 50, y: 50, label: "Model-Driven App", description: "Data-first design - UI generated from Dataverse tables" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Code Apps: Enable professional developers to build custom web applications using standard frameworks like React and TypeScript within a code-first IDE (like Visual Studio Code), while seamlessly integrating with Power Platform data sources and managed platform policies.  The focus today is on Canvas Apps.",
        },
      ],
      notes: "In this bootcamp, we will focus on Canvas Apps as they are the most flexible and beginner-friendly.",
    },
    // 10. How do PowerApps Work? (NEW)
    {
      id: "overview-10",
      title: "How do PowerApps Work?",
      subtitle: "Understanding the data flow",
      steps: [
        {
          stepNumber: 1,
          instruction: "Power Apps work by connecting a front-end interface to various data sources. Users enter data via the app, which flows through connectors to databases like Dataverse, SharePoint, SQL, or Excel.",
          imagePlaceholder: "How Power Apps work - data flow diagram",
          imageSrc: howPowerAppsWork,
        },
        {
          stepNumber: 2,
          instruction: "Data can be processed individually via Dataverse or in bulk via SQL. Power Automate handles workflow automation, while Power BI provides visualization and reporting.",
          imagePlaceholder: "Power Platform data flow diagram",
          imageSrc: powerPlatformDataFlow,
          hotspots: [],
        },
      ],
    },
    // 11. Power Apps Examples (NEW)
    {
      id: "overview-11",
      title: "Power Apps Examples",
      subtitle: "Real-world use cases for business apps",
      steps: [
        {
          stepNumber: 1,
          instruction: "Power Apps can be used as an entry point to drive automation or visualize information. Examples include HR dashboards (PeoplePulse), property inspections (Fabrikam Residences), project allocation tools, and calendar scheduling apps.",
          imagePlaceholder: "Power Apps real-world examples",
          imageSrc: powerAppsExamples,
        },
        {
          stepNumber: 2,
          instruction: "Create simple mobile-ready applications and access apps from a wide variety of sources. These examples show the versatility of Canvas Apps across different industries.",
          imagePlaceholder: "Power Apps examples showcase",
          imageSrc: powerAppsExamplesImg,
          hotspots: [],
        },
      ],
    },
    // 12. Places to Access Power Apps (NEW)
    {
      id: "overview-12",
      title: "Places to Access Power Apps",
      subtitle: "Multiple ways to reach your apps",
      steps: [
        {
          stepNumber: 1,
          instruction: "You can access Power Apps from many places: the M365 App (Office.com), via email links, through the Power Apps mobile app, within Microsoft Teams, or directly via URL.",
          imagePlaceholder: "Places to access Power Apps",
          imageSrc: placesToAccessPowerApps,
        },
        {
          stepNumber: 2,
          instruction: "The Power Apps mobile app is available on iOS and Android. Apps can also be pinned to the Teams sidebar or added as tabs in Teams channels for easy team access.",
        },
      ],
    },
    // 13. Understanding Connectors (existing)
    {
      id: "overview-13",
      title: "Understanding Connectors",
      subtitle: "How Power Apps connects to your data",
      steps: [
        {
          stepNumber: 1,
          instruction: "Connectors are pre-built bridges between Power Apps and data sources like SharePoint, Microsoft 365, SQL Server, and third-party services.",
          imagePlaceholder: "Connector gallery showing available connectors",
          imageSrc: connectorsGallery,
          hotspots: [
            { id: "conn-1", x: 10, y: 33, label: "Excel Online (OneDrive)", description: "Connect to Excel files stored in OneDrive for data storage" },
            { id: "conn-2", x: 30, y: 33, label: "Office 365 Outlook", description: "Send emails, manage calendar events and contacts" },
            { id: "conn-3", x: 50, y: 33, label: "OneDrive for Business", description: "Access and manage files in OneDrive cloud storage" },
            { id: "conn-4", x: 70, y: 33, label: "Microsoft Teams", description: "Send messages and manage Teams channels and chats" },
            { id: "conn-5", x: 90, y: 33, label: "Microsoft To-Do", description: "Create and manage tasks in Microsoft To-Do" },
            { id: "conn-6", x: 10, y: 73, label: "Office 365 Users", description: "Access user profiles and directory information" },
            { id: "conn-7", x: 30, y: 73, label: "Microsoft Forms", description: "Create surveys and collect responses" },
            { id: "conn-8", x: 50, y: 73, label: "Power Apps Notification V2", description: "Send push notifications to Power Apps mobile users" },
            { id: "conn-9", x: 70, y: 73, label: "SharePoint", description: "Connect to SharePoint lists and document libraries" },
            { id: "conn-10", x: 90, y: 73, label: "Planner", description: "Create and manage tasks and plans in Microsoft Planner" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "There are over 400 connectors available, plus you can create custom connectors for any REST API.",
        },
      ],
    },
    // 14. Types of Connectors (NEW)
    {
      id: "overview-14",
      title: "Types of Connectors",
      subtitle: "Standard, Premium, and Custom connectors",
      steps: [
        {
          stepNumber: 1,
          instruction: "Prebuilt Connectors are ready-made connectors for cloud apps and data. Standard Connectors require a Power Apps Seeded License. Premium Connectors require a Power Apps Premium License.",
        },
        {
          stepNumber: 2,
          instruction: "Custom Connectors are connectors you build yourself to support your apps or data that might not be residing in the cloud. You can connect to any REST API.",
        },
      ],
    },
    // 15. What Are Environments? (existing)
    {
      id: "overview-15",
      title: "What Are Environments?",
      subtitle: "Organize and manage your Power Platform resources",
      steps: [
        {
          stepNumber: 1,
          instruction: "An environment is a space to store, manage, and share your organization's business data, apps, chatbots, and flows. It also serves as a container to separate apps that might have different roles, security requirements, or target audiences.",
          imagePlaceholder: "Power Platform environments diagram",
          imageSrc: environmentsOverview,
          hotspots: [
            { id: "env-1", x: 15, y: 75, label: "Default Environment", description: "The environment every tenant gets automatically — shared by all users in the organization" },
            { id: "env-2", x: 15, y: 30, label: "Personal DEV", description: "Individual developer sandboxes for building and testing apps independently" },
            { id: "env-3", x: 45, y: 30, label: "Shared DEV", description: "Shared development environments for team collaboration on solutions" },
            { id: "env-4", x: 45, y: 75, label: "UAT", description: "User Acceptance Testing environments where business users validate solutions before production" },
            { id: "env-5", x: 80, y: 30, label: "Production (Contoso)", description: "Live production environments where end users access the final deployed apps" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Best practice: Use separate environments for Development, Testing (UAT), and Production to ensure changes are validated before reaching end users.",
        },
      ],
      notes: "Environments help enforce security boundaries and manage the application lifecycle from development to production.",
    },
    // 16. Power Fx Functions (NEW)
    {
      id: "overview-16",
      title: "What are Functions in Power Fx?",
      subtitle: "Understanding functions with a bubble tea analogy",
      steps: [
        {
          stepNumber: 1,
          instruction: "A function is like giving instructions to an app in a specific order. Just like ordering bubble tea, you must provide the right inputs in the correct sequence to get the expected result.",
          imagePlaceholder: "Power Fx functions explained",
          imageSrc: powerFxFunctions,
        },
        {
          stepNumber: 2,
          instruction: "Example: OrderBubbleTea(flavor, sugarLevel, iceLevel, toppings) — flavor is first (the main part), sugarLevel and iceLevel modify the drink, and toppings are optional additions.",
        },
      ],
      codeSnippets: [
        {
          id: "pfx-bubble",
          title: "Function Syntax Example",
          code: "OrderBubbleTea( \"classic milk tea\", \"50%\", \"regular ice\", \"pearls\" )\nOrderBubbleTea( \"green tea\", \"25%\", \"less ice\" )",
          language: "powerfx",
          explanation: [
            { line: "OrderBubbleTea(...)", meaning: "The function name — what action to perform" },
            { line: "\"classic milk tea\"", meaning: "First parameter: the flavor (required)" },
            { line: "\"50%\"", meaning: "Second parameter: sugar level" },
            { line: "\"pearls\"", meaning: "Last parameter: toppings (optional)" },
          ],
        },
      ],
    },
    // 17. Power Fx Formulas Reference (NEW)
    {
      id: "overview-17",
      title: "PowerApps Formulas — Think Excel",
      subtitle: "Common functions you'll use every day",
      steps: [
        {
          stepNumber: 1,
          instruction: "Power Fx formulas work just like Excel. Common functions include Filter, LookUp, Navigate, Collect, Patch, Sort, Sum, If, and many more. The formula bar provides suggestions and auto-completion.",
          imagePlaceholder: "Power Fx formulas reference",
          imageSrc: powerFxFormulasRef,
        },
      ],
    },
    // 18. Types of Power Fx Formulas (NEW)
    {
      id: "overview-18",
      title: "Types of Power Fx Formulas",
      subtitle: "Functions, Signals, Enumerations, and Named Operators",
      steps: [
        {
          stepNumber: 1,
          instruction: "Functions: Take parameters, perform an operation, return a value. Example: Text(ThisItem.Date, \"mm-dd-yyyy\")",
          imagePlaceholder: "Types of Power Fx formulas",
          imageSrc: typesPowerFxFormulas,
        },
        {
          stepNumber: 2,
          instruction: "Signals: No parameters needed, just give output. Example: UTCNow(). Enumerations: Pre-defined constant values. Example: Color.Blue, Color.Black.",
        },
        {
          stepNumber: 3,
          instruction: "Named Operators: Reserved keywords used by PowerApps. Examples: ThisItem (refers to current gallery item), Parent (refers to parent control).",
        },
      ],
      codeSnippets: [
        {
          id: "pfx-types",
          title: "Formula Type Examples",
          code: "// Function\nText(ThisItem.Date, \"mm-dd-yyyy\")\n\n// Signal\nUTCNow()\n\n// Enumeration\nColor.Blue\n\n// Named Operator\nThisItem.Name",
          language: "powerfx",
          explanation: [
            { line: "Text(ThisItem.Date, \"mm-dd-yyyy\")", meaning: "Function that formats a date value as text" },
            { line: "UTCNow()", meaning: "Signal that returns the current UTC date/time" },
            { line: "Color.Blue", meaning: "Enumeration — a pre-defined constant value" },
            { line: "ThisItem.Name", meaning: "Named Operator — refers to the current item in a gallery" },
          ],
        },
      ],
    },
    // 19. Variables & Data Types (NEW)
    {
      id: "overview-19",
      title: "Variables & Data Types",
      subtitle: "Temporarily store and manage dynamic data",
      steps: [
        {
          stepNumber: 1,
          instruction: "Variables temporarily hold data that can change dynamically — like Excel cell references. Types include name, date/time, email address, etc. Power Apps formulas work similarly to Excel formulas.",
          imagePlaceholder: "Variables in Power Apps",
          imageSrc: variablesSlide,
        },
        {
          stepNumber: 2,
          instruction: "Data types tell the computer how to interpret values: Number (123.456), Text (\"Hello World\"), Boolean (True/False), DateTime (1/12/2017 12:00 PM), Date (1/12/2017). All can hold blank (null) values.",
          imagePlaceholder: "Data types overview",
          imageSrc: dataTypesSlide,
        },
        {
          stepNumber: 3,
          instruction: "Why data types matter: 1 + 1 = 2 (numbers), but \"1\" + \"1\" = \"11\" (text concatenation). Using wrong data types leads to unexpected results or errors. Data types must be the SAME for operations.",
          imagePlaceholder: "Why we need data types",
          imageSrc: whyDataTypes,
        },
      ],
    },
    // 20. Saving vs Publishing & Sharing (NEW)
    {
      id: "overview-20",
      title: "Saving vs Publishing & Sharing",
      subtitle: "Understand the app lifecycle",
      steps: [
        {
          stepNumber: 1,
          instruction: "Saving: Saves new changes and increases the version number, making it available to all makers as the latest version. Publishing: Releases the new version to all users so they can see changes and use new features.",
          imagePlaceholder: "Saving vs Publishing",
          imageSrc: savingVsPublishing,
        },
        {
          stepNumber: 2,
          instruction: "Best practice: Save frequently. Publish only when you have fully tested an app and are confident the formulas and functionality work!",
        },
        {
          stepNumber: 3,
          instruction: "Sharing: You can share your app via the Share button in Power Apps Studio or the maker portal. Add people as Users or Co-owners, and ensure your data connections have been shared with all users.",
          imagePlaceholder: "Saving vs Publishing",
          imageSrc: savingVsPublishingNew,
        },
      ],
    },
    // 21. Copilot in PowerApps (NEW)
    {
      id: "overview-21",
      title: "Copilot in PowerApps",
      subtitle: "AI-assisted app building (Preview)",
      steps: [
        {
          stepNumber: 1,
          instruction: "With Copilot in Power Apps, you get in-app guidance using natural language processing to help you build your app. Just describe what your app should do — collect RSVPs, track sales leads, list inventory, or manage inspections.",
          imagePlaceholder: "Copilot in PowerApps",
          imageSrc: copilotInPowerApps,
        },
        {
          stepNumber: 2,
          instruction: "Other ways to create an app: Start with data (create tables or import from Excel), start with a page design (choose from layouts), or start with an app template (fully-functional business templates).",
        },
      ],
    },
    // 22. Dataverse (NEW)
    {
      id: "overview-22",
      title: "Microsoft Dataverse",
      subtitle: "Securely store and manage data for Power Apps",
      steps: [
        {
          stepNumber: 1,
          instruction: "Dataverse allows you to securely store and manage data for PowerApps. Store data in standard and custom tables, build Power Apps and automate workflows against the data, and add business rules, validation, and access control.",
          imagePlaceholder: "Dataverse overview",
          imageSrc: dataverseSlide,
        },
        {
          stepNumber: 2,
          instruction: "Dataverse features include: standard & custom tables, calculated & rollup columns, business rules & validation, data import via Power Query, row-level security, and a production-ready pro developer SDK.",
          imagePlaceholder: "Dataverse features",
          imageSrc: dataverseFeatures,
        },
      ],
    },
    // 23. Power Automate Overview (existing)
    {
      id: "overview-23",
      title: "Power Automate Overview",
      subtitle: "Automate repetitive tasks and workflows",
      steps: [
        {
          stepNumber: 1,
          instruction: "Power Automate (formerly Microsoft Flow) lets you create automated workflows between apps and services to synchronize files, get notifications, collect data, and more.",
          imagePlaceholder: "Power Automate flow designer",
          imageSrc: powerAutomateOverview,
        },
        {
          stepNumber: 2,
          instruction: "Common use cases include: approval workflows, email notifications, data synchronization, and scheduled reports.",
        },
      ],
    },
    // 24. Power BI Overview (existing)
    {
      id: "overview-24",
      title: "Power BI Overview",
      subtitle: "Transform data into visual insights",
      steps: [
        {
          stepNumber: 1,
          instruction: "Power BI is a business analytics service that lets you visualize your data and share insights across your organization.",
          imageSrc: powerBiOverview,
          imagePlaceholder: "Power BI dashboard overview",
          hotspots: [],
        },
        {
          stepNumber: 2,
          instruction: "Create interactive dashboards and reports that update in real-time as your data changes.",
        },
      ],
    },
    // 25. Copilot Studio Overview (existing)
    {
      id: "overview-25",
      title: "Copilot Studio Overview",
      subtitle: "Build AI-powered chatbots",
      steps: [
        {
          stepNumber: 1,
          instruction: "Copilot Studio (formerly Power Virtual Agents) lets you create intelligent chatbots without writing code.",
          imagePlaceholder: "Copilot Studio Overview",
          imageSrc: copilotStudioOverview,
          hotspots: [],
        },
        {
          stepNumber: 2,
          instruction: "Use natural language processing to understand user questions and provide automated responses.",
        },
      ],
    },
    // 26. How We Use Power Platform Tools Together (NEW)
    {
      id: "overview-26",
      title: "How We Use Power Platform Tools Together",
      subtitle: "A typical end-to-end flow across the platform",
      steps: [
        {
          stepNumber: 1,
          instruction: "This diagram shows how the different Power Platform tools connect in a typical business solution — from user-facing apps to databases, automation, and dashboards.",
          imagePlaceholder: "Power Platform Tools Summary Diagram",
          imageSrc: powerPlatformSummary,
          hotspots: [
            { id: "summary-1", x: 30, y: 10, label: "User Interface / Front End", description: "PowerApps, Forms, and Teams provide the user-facing layer where people interact with your solution." },
            { id: "summary-2", x: 25, y: 55, label: "Database", description: "Dataverse, SharePoint, and Excel serve as the data storage layer for your applications." },
            { id: "summary-3", x: 72, y: 35, label: "Automation", description: "Power Automate and Copilot Studio handle automated workflows and AI-powered interactions." },
            { id: "summary-4", x: 72, y: 70, label: "Trigger Events", description: "Automated actions like sending emails, Teams messages, and push notifications." },
            { id: "summary-5", x: 22, y: 85, label: "Dashboard", description: "Power BI provides real-time dashboards and analytics from your data." },
          ],
        },
      ],
    },
    // 27. What We'll Build Today (existing)
    {
      id: "overview-27",
      title: "What We'll Build Today",
      subtitle: "Receipt Tracker Application",
      steps: [
        {
          stepNumber: 1,
          instruction: "Today we will build a complete Receipt Tracker App that allows users to capture, categorize, and manage their receipts digitally.",
          imagePlaceholder: "Preview of completed Receipt Tracker App",
          imageSrc: receiptTrackerApp,
          hotspots: [
            { id: "app-1", x: 35, y: 65, label: "Submit Invoice", description: "Navigate to the form for submitting a new invoice with details and photo capture" },
            { id: "app-2", x: 65, y: 65, label: "View Invoices", description: "Browse and manage all previously submitted invoices" },
          ],
        },
      ],
      notes: "This app will use SharePoint as the data source and include receipt capture, categorization, and reporting features.",
    },
  ],
};
