import { SlideDeck } from "@/types/slides";

import page6 from "@/assets/lab/page_6.jpg";
import page7 from "@/assets/lab/page_7.jpg";
import page8 from "@/assets/lab/page_8.jpg";
import page9 from "@/assets/lab/page_9.jpg";
import page10 from "@/assets/lab/page_10.jpg";
import page11 from "@/assets/lab/page_11.jpg";
import page12 from "@/assets/lab/page_12.jpg";
import page13 from "@/assets/lab/page_13.jpg";
import page14 from "@/assets/lab/page_14.jpg";
import page15 from "@/assets/lab/page_15.jpg";
import page16 from "@/assets/lab/page_16.jpg";
import page17 from "@/assets/lab/page_17.jpg";
import page18 from "@/assets/lab/page_18.jpg";
import page19 from "@/assets/lab/page_19.jpg";
import page20 from "@/assets/lab/page_20.jpg";
import page21 from "@/assets/lab/page_21.jpg";
import page22 from "@/assets/lab/page_22.jpg";
import page23 from "@/assets/lab/page_23.jpg";
import page24 from "@/assets/lab/page_24.jpg";
import page25 from "@/assets/lab/page_25.jpg";
import page26 from "@/assets/lab/page_26.jpg";
import page27 from "@/assets/lab/page_27.jpg";
import page28 from "@/assets/lab/page_28.jpg";
import page29 from "@/assets/lab/page_29.jpg";
import page30 from "@/assets/lab/page_30.jpg";
import page31 from "@/assets/lab/page_31.jpg";
import page32 from "@/assets/lab/page_32.jpg";
import page33 from "@/assets/lab/page_33.jpg";
import page34 from "@/assets/lab/page_34.jpg";
import page35 from "@/assets/lab/page_35.jpg";
import page36 from "@/assets/lab/page_36.jpg";
import page37 from "@/assets/lab/page_37.jpg";
import page38 from "@/assets/lab/page_38.jpg";
import page39 from "@/assets/lab/page_39.jpg";
import page40 from "@/assets/lab/page_40.jpg";
import page41 from "@/assets/lab/page_41.jpg";
import page42 from "@/assets/lab/page_42.jpg";
import page43 from "@/assets/lab/page_43.jpg";
import page44 from "@/assets/lab/page_44.jpg";
import page45 from "@/assets/lab/page_45.jpg";
import page46 from "@/assets/lab/page_46.jpg";
import page47 from "@/assets/lab/page_47.jpg";
import page48 from "@/assets/lab/page_48.jpg";
import page49 from "@/assets/lab/page_49.jpg";
import page50 from "@/assets/lab/page_50.jpg";

export const handsOnDeck: SlideDeck = {
  id: "hands-on",
  title: "Hands-On Lab: Building the Finance Invoice App",
  description: "Step-by-step exercises to build a complete Invoice Processing Power App with Receipt Processor AI",
  slides: [
    // ==========================================
    // Exercise 1: Preparing Data and Creating a New Solution
    // ==========================================
    {
      id: "ex1-intro",
      exerciseNumber: 1,
      title: "Preparing Data and Creating a New Solution",
      subtitle: "Import data and set up your solution environment",
      steps: [],
      notes: "In this exercise, we will create a new solution to store all the flows and apps related to our app.\n\nObjectives: Create a new solution for your Power Platform developments.\n\nRequires: InvoiceProcessingAppImportData_1_0_0_1.zip, invoices_last3months_simple_approval.xlsx\n\nEstimated time: 15 mins",
      downloadLinks: [
        { label: "Bootcamp Files (ZIP)", href: "/downloads/Power_Apps_Foundation_Bootcamp_815SQN.zip" },
      ],
    },
    {
      id: "ex1-task1",
      exerciseNumber: 1,
      title: "Task 1: Importing Invoice Table Schema and Data",
      subtitle: "Import the solution and run the data flow",
      steps: [
        {
          stepNumber: 1,
          instruction: "Go to make.powerapps.com and click on Solutions in the left navigation.",
          imagePlaceholder: "Power Apps Solutions page",
          imageSrc: page6,
          hotspots: [
            { id: "e1t1-1", x: 8, y: 45, label: "Solutions", description: "Navigate to Solutions from the left menu" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Click Solutions in the left panel, then click Import Solution.",
          imagePlaceholder: "Solutions page with Import button",
          imageSrc: page7,
          hotspots: [
            { id: "e1t1-2", x: 30, y: 12, label: "Import Solution", description: "Click to import a solution zip file" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Click Browse and select InvoiceProcessingAppImportData_1_0_0_1.zip from lab files. Click Next and Import.",
          imagePlaceholder: "Import solution dialog",
          imageSrc: page8,
          hotspots: [
            { id: "e1t1-3", x: 45, y: 75, label: "Browse", description: "Browse for the solution zip file" },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Review the connections screen. Click Import. Meanwhile, upload invoices_last3months_simple_approval.xlsx to your OneDrive folder.",
          imagePlaceholder: "Connections and OneDrive upload",
          imageSrc: page9,
          hotspots: [
            { id: "e1t1-4a", x: 65, y: 45, label: "Import", description: "Click Import to begin the solution import" },
            { id: "e1t1-4b", x: 50, y: 85, label: "OneDrive Upload", description: "Upload the Excel file to your OneDrive" },
          ],
        },
        {
          stepNumber: 5,
          instruction: "Once the solution is imported, you will receive a success message. Click into the imported solution.",
          imagePlaceholder: "Solution imported successfully",
          imageSrc: page10,
          hotspots: [
            { id: "e1t1-5", x: 50, y: 55, label: "InvoiceProcessingAppImportData", description: "Click to open the imported solution" },
          ],
        },
        {
          stepNumber: 6,
          instruction: "Once inside the solution, open Import Invoice Data Flow to edit in a new tab.",
          imagePlaceholder: "Solution contents with Cloud Flow",
          imageSrc: page10,
          hotspots: [
            { id: "e1t1-6", x: 40, y: 75, label: "Import Invoice Data", description: "Open this Cloud Flow to edit it" },
          ],
        },
        {
          stepNumber: 7,
          instruction: "Expand 'List rows present in a table' step and select 'My Drive' for Document Library. Set the File to /invoices_last3months_simple_approval.xlsx and Table to Table1.",
          imagePlaceholder: "Flow step configuration",
          imageSrc: page11,
          hotspots: [
            { id: "e1t1-7a", x: 55, y: 30, label: "Document Library", description: "Select 'OneDrive' from the dropdown" },
            { id: "e1t1-7b", x: 55, y: 40, label: "File Path", description: "Set to /invoices_last3months_simple_approval.xlsx" },
          ],
        },
        {
          stepNumber: 8,
          instruction: "Save and Test run the flow to import data.",
          imagePlaceholder: "Save and test the flow",
          imageSrc: page11,
          hotspots: [
            { id: "e1t1-8", x: 15, y: 65, label: "Save & Test", description: "Save the flow and run a test to import invoice data" },
          ],
        },
        {
          stepNumber: 9,
          instruction: "Once run, Invoice table should have data inside. Verify the data has been imported correctly.",
          imagePlaceholder: "Invoice table with imported data",
          imageSrc: page12,
          hotspots: [
            { id: "e1t1-9", x: 50, y: 75, label: "Invoice Data", description: "The table should now show imported invoice records" },
          ],
        },
      ],
      notes: "The flow imports data from the Excel spreadsheet into the Dataverse Invoice table. Make sure the Excel file is uploaded to OneDrive before running the flow.",
    },
    {
      id: "ex1-task2",
      exerciseNumber: 1,
      title: "Task 2: Creating a Solution",
      subtitle: "Create a new solution for your Power Platform developments",
      steps: [
        {
          stepNumber: 1,
          instruction: "Go to make.powerapps.com and click on Solutions.",
          imagePlaceholder: "Power Apps home - Solutions",
          imageSrc: page13,
          hotspots: [
            { id: "e1t2-1", x: 8, y: 45, label: "Solutions", description: "Navigate to Solutions" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Click Solutions, then click + New Solution.",
          imagePlaceholder: "New Solution button",
          imageSrc: page14,
          hotspots: [
            { id: "e1t2-2", x: 20, y: 12, label: "+ New Solution", description: "Create a new solution" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Enter Solution Details: Display name = 'InvoiceProcessingApp', select CDS Default Publisher, Version = 1.0.0.0. Click Create.",
          imagePlaceholder: "New solution form",
          imageSrc: page15,
          hotspots: [
            { id: "e1t2-3a", x: 50, y: 30, label: "Display Name", description: "Enter 'InvoiceProcessingApp'" },
            { id: "e1t2-3b", x: 50, y: 50, label: "Publisher", description: "Select CDS Default Publisher" },
          ],
        },
        {
          stepNumber: 4,
          instruction: "You will be navigated to the empty Solution page. Your solution is now ready for development.",
        },
      ],
    },

    // ==========================================
    // Exercise 2: Creating the Canvas App and Designing the Home Screen
    // ==========================================
    {
      id: "ex2-intro",
      exerciseNumber: 2,
      title: "Creating the Canvas App and Designing the Home Screen",
      subtitle: "Create a responsive canvas app with a home screen for user navigation",
      steps: [],
      notes: "Objectives: Use built-in responsive layout templates, change app settings to be more responsive.\n\nRequires: App Icons (Upload.svg, List.svg, Dashboard.svg)\n\nEstimated time: 20 mins",
    },
    {
      id: "ex2-task1",
      exerciseNumber: 2,
      title: "Task 1: Creating the Responsive App",
      subtitle: "Create a new canvas app and configure responsive settings",
      steps: [
        {
          stepNumber: 1,
          instruction: "In your solution, click +New > App > Canvas app. Provide a name for the app and click Create.",
          imagePlaceholder: "Create canvas app from solution",
          imageSrc: page17,
          hotspots: [
            { id: "e2t1-1a", x: 30, y: 25, label: "+New > App > Canvas app", description: "Create a new Canvas app from the solution" },
            { id: "e2t1-1b", x: 50, y: 70, label: "App Name & Create", description: "Enter app name and click Create" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Once in the app designer, click the settings icon. Set Display > App layout to Responsive. Switch on Modern controls and themes under Updates. Close the Settings window.",
          imagePlaceholder: "App settings - Responsive and Modern controls",
          imageSrc: page18,
          hotspots: [
            { id: "e2t1-2a", x: 55, y: 25, label: "App Layout: Responsive", description: "Set the app layout to Responsive so it resizes to match the screen" },
            { id: "e2t1-2b", x: 55, y: 65, label: "Modern Controls & Themes", description: "Enable modern controls for the latest UI components" },
          ],
        },
      ],
    },
    {
      id: "ex2-task2",
      exerciseNumber: 2,
      title: "Task 2: Editing Home Screen",
      subtitle: "Add a Welcome screen and customize the layout",
      steps: [
        {
          stepNumber: 1,
          instruction: "Click + New screen > Welcome screen. Rename the screen to Screen_Home.",
          imagePlaceholder: "Add Welcome screen",
          imageSrc: page19,
          hotspots: [
            { id: "e2t2-1a", x: 35, y: 55, label: "Welcome Screen", description: "Select the Welcome screen template" },
            { id: "e2t2-1b", x: 15, y: 85, label: "Rename to Screen_Home", description: "Rename the screen to Screen_Home" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Delete Screen1. Select Header and change Title to 'Finance Invoice App'. Click Logo and select any stock image you like.",
          imagePlaceholder: "Delete screen and update header",
          imageSrc: page20,
          hotspots: [
            { id: "e2t2-2a", x: 20, y: 40, label: "Delete Screen1", description: "Right-click Screen1 and select Delete" },
            { id: "e2t2-2b", x: 55, y: 25, label: "Header Title", description: "Change title to 'Finance Invoice App'" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Change the OnSelectLogo property of Header to: Navigate(Screen_Home, ScreenTransition.Cover)",
          imagePlaceholder: "OnSelectLogo property",
          imageSrc: page21,
          hotspots: [
            { id: "e2t2-3", x: 55, y: 15, label: "OnSelectLogo", description: "Set navigation formula for logo click" },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Expand Main Container from Tree View. Select and delete the bottom 3 containers to clean up the layout.",
          imagePlaceholder: "Delete unused containers",
          imageSrc: page22,
          hotspots: [
            { id: "e2t2-4", x: 15, y: 60, label: "Delete Containers", description: "Select and delete Container4, Container5, Container6" },
          ],
        },
        {
          stepNumber: 5,
          instruction: "Upload Icons to the app by clicking Media > + Add media. Upload Upload.svg, List.svg, and Dashboard.svg from the Icons folder.",
          imagePlaceholder: "Upload media icons",
          imageSrc: page22,
          hotspots: [
            { id: "e2t2-5", x: 15, y: 80, label: "Media > + Add media", description: "Upload the 3 SVG icon files" },
          ],
        },
        {
          stepNumber: 6,
          instruction: "Select each icon on Home screen and update Image properties: First Icon = Upload (Border Radius: 0), Second Icon = List (Border Radius: 0), Third Icon = Dashboard (Border Radius: 0).",
          imagePlaceholder: "Update icon images",
          imageSrc: page23,
          hotspots: [
            { id: "e2t2-6", x: 25, y: 50, label: "Upload Icon", description: "Set Image property to Upload" },
            { id: "e2t2-6b", x: 50, y: 50, label: "List Icon", description: "Set Image property to List" },
            { id: "e2t2-6c", x: 75, y: 50, label: "Dashboard Icon", description: "Set Image property to Dashboard" },
          ],
        },
        {
          stepNumber: 7,
          instruction: "Select the Text controls under each image and update: First = 'Submit Invoice' / 'Submit invoice for approval', Second = 'Invoices' / 'View Invoices', Third = 'Dashboard' / 'Invoice processing trend'. Remember to Save the App!",
          imagePlaceholder: "Completed home screen",
          imageSrc: page23,
          hotspots: [
            { id: "e2t2-7a", x: 25, y: 65, label: "Submit Invoice", description: "Title: Submit Invoice, Description: Submit invoice for approval" },
            { id: "e2t2-7b", x: 50, y: 65, label: "Invoices", description: "Title: Invoices, Description: View Invoices" },
            { id: "e2t2-7c", x: 75, y: 65, label: "Dashboard", description: "Title: Dashboard, Description: Invoice processing trend" },
          ],
        },
      ],
      codeSnippets: [
        {
          id: "home-nav",
          title: "Header OnSelectLogo Property",
          code: "Navigate(Screen_Home, ScreenTransition.Cover)",
          language: "powerfx",
          explanation: [
            { line: "Navigate(Screen_Home, ScreenTransition.Cover)", meaning: "When the logo is clicked, navigate back to the home screen with a Cover transition effect." },
          ],
        },
      ],
      notes: "Important! Remember to Save the App after making changes.",
    },

    // ==========================================
    // Exercise 3: Connecting to Data and Displaying it
    // ==========================================
    {
      id: "ex3-intro",
      exerciseNumber: 3,
      title: "Connecting to Data and Displaying it",
      subtitle: "Display invoice data from Dataverse in a Table control",
      steps: [],
      notes: "In this exercise, we will display data from the Invoices table created in Exercise 1 and customize the look and feel.\n\nObjectives: Connect to a Dataverse table, display data in a Table control.\n\nEstimated time: 20 mins",
    },
    {
      id: "ex3-task1",
      exerciseNumber: 3,
      title: "Task 1: Connecting to the Dataverse Table",
      subtitle: "Add the Invoice table as a data source",
      steps: [
        {
          stepNumber: 1,
          instruction: "Click on Add data and locate the Invoice table. Click it to add as a data source.",
          imagePlaceholder: "Add data - Invoice table",
          imageSrc: page25,
          hotspots: [
            { id: "e3t1-1a", x: 35, y: 12, label: "Add Data", description: "Click Add data to search for tables" },
            { id: "e3t1-1b", x: 35, y: 75, label: "Invoice Table", description: "Select the Invoice table from Dataverse" },
          ],
        },
      ],
    },
    {
      id: "ex3-task2",
      exerciseNumber: 3,
      title: "Task 2: Displaying the Data in a Table Control",
      subtitle: "Create a screen with a data table",
      steps: [
        {
          stepNumber: 1,
          instruction: "Click New screen > Header and footer to add a new screen. Rename the screen to Screen_Invoices. Select the bottom container and delete it.",
          imagePlaceholder: "New screen setup",
          imageSrc: page26,
          hotspots: [
            { id: "e3t2-1", x: 50, y: 50, label: "Header & Footer Screen", description: "Add a new screen with header and footer template" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Copy Header1 from Screen_Home and paste in Screen_Invoices's Header Container.",
          imagePlaceholder: "Copy header from home screen",
          imageSrc: page27,
          hotspots: [
            { id: "e3t2-2", x: 25, y: 45, label: "Copy Header1", description: "Right-click Header1 and copy, then paste into the new screen's header container" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Delete the old Header from Screen_Invoices. Click Insert > Table into the MainContainer.",
          imagePlaceholder: "Insert Table control",
          imageSrc: page28,
          hotspots: [
            { id: "e3t2-3a", x: 25, y: 30, label: "Delete Old Header", description: "Remove the default header" },
            { id: "e3t2-3b", x: 35, y: 55, label: "Insert > Table", description: "Add a Table control to display data" },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Select Invoice table as data source for the table. Set Width = Parent.Width and FillPortions = 1.",
          imagePlaceholder: "Configure table data source and properties",
          imageSrc: page29,
          hotspots: [
            { id: "e3t2-4a", x: 35, y: 35, label: "Invoice Data Source", description: "Select Invoice as the table's data source" },
            { id: "e3t2-4b", x: 55, y: 55, label: "Width: Parent.Width", description: "Set table width to fill parent" },
          ],
        },
        {
          stepNumber: 5,
          instruction: "Change the fields displayed by clicking Edit beside Fields. Keep only: VendorName, InvoiceId, Amount, InvoiceDate, ApprovalStatus, ApprovalRaisedDate, ApprovalReceivedDate.",
          imagePlaceholder: "Edit table fields",
          imageSrc: page30,
          hotspots: [
            { id: "e3t2-5", x: 75, y: 45, label: "Edit Fields", description: "Click Edit to select which fields to display" },
          ],
        },
      ],
      codeSnippets: [
        {
          id: "table-width",
          title: "Table Width Property",
          code: "Parent.Width",
          language: "powerfx",
          explanation: [
            { line: "Parent.Width", meaning: "Makes the table stretch to fill its parent container's width, ensuring responsive layout." },
          ],
        },
      ],
      notes: "The Table control automatically provides sorting functionality for each column.",
    },

    // ==========================================
    // Exercise 4: Filtering the Table
    // ==========================================
    {
      id: "ex4-intro",
      exerciseNumber: 4,
      title: "Filtering the Table",
      subtitle: "Add filter controls for Vendor Name and Date Range",
      steps: [],
      notes: "In this exercise, you will learn how to perform filtering on the table to quickly find information.\n\nObjectives: Filter a table by Vendor Name, filter by Date Range.\n\nEstimated time: 20 mins",
    },
    {
      id: "ex4-task1",
      exerciseNumber: 4,
      title: "Task 1: Creating Filter Controls",
      subtitle: "Add ComboBox and DatePicker controls for filtering",
      steps: [
        {
          stepNumber: 1,
          instruction: "Insert a new Horizontal Container to Main Container. Reorder the new Container to top. Switch Off Flexible height and set Height to 50.",
          imagePlaceholder: "Add horizontal container for filters",
          imageSrc: page32,
          hotspots: [
            { id: "e4t1-1a", x: 35, y: 40, label: "Horizontal Container", description: "Insert a horizontal container for filter controls" },
            { id: "e4t1-1b", x: 25, y: 70, label: "Reorder to Top", description: "Move the container above the table" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Add 6 controls to the container: Text ('Vendor Name'), ComboBox (name: Combo_VendorName, width: 300), Text ('Invoice Date (From)', width: 140), DatePicker (name: Date_From, width: 300), Text ('Invoice Date (To)', width: 140), DatePicker (name: Date_To, width: 300).",
          imagePlaceholder: "Filter controls layout",
          imageSrc: page33,
          hotspots: [
            { id: "e4t1-2a", x: 20, y: 12, label: "Vendor Name Filter", description: "Text label + ComboBox for vendor selection" },
            { id: "e4t1-2b", x: 55, y: 12, label: "Date From Filter", description: "Text label + DatePicker for start date" },
            { id: "e4t1-2c", x: 80, y: 12, label: "Date To Filter", description: "Text label + DatePicker for end date" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Insert this formula into OnVisible property of Screen_Invoices to populate the vendor dropdown. Set Items property of Combo_VendorName to colVendors. Set DefaultSelectedItems to [\"All\"].",
          imagePlaceholder: "OnVisible formula and ComboBox setup",
          imageSrc: page34,
          hotspots: [
            { id: "e4t1-3", x: 50, y: 40, label: "OnVisible Formula", description: "ClearCollect formula to populate vendor list" },
          ],
        },
      ],
      codeSnippets: [
        {
          id: "vendor-collect",
          title: "Screen OnVisible – Populate Vendor List",
          code: "ClearCollect(\n    colVendors,\n    {Value: \"All\"},\n    Distinct(ShowColumns(Invoice, VendorName), cr61e_vendorname)\n)",
          language: "powerfx",
          explanation: [
            { line: "ClearCollect(colVendors, ...)", meaning: "Creates a local collection called colVendors, clearing any existing data first." },
            { line: "{Value: \"All\"}", meaning: "Adds an 'All' option at the top of the dropdown list." },
            { line: "Distinct(ShowColumns(Invoice, VendorName), ...)", meaning: "Gets unique vendor names from the Invoice table to populate the dropdown." },
          ],
        },
      ],
    },
    {
      id: "ex4-task2",
      exerciseNumber: 4,
      title: "Task 2: Applying Filter",
      subtitle: "Wire up navigation and table filtering formulas",
      steps: [
        {
          stepNumber: 1,
          instruction: "Click Screen_Home. Set OnSelect property of Invoices Icon to: Navigate(Screen_Invoices, ScreenTransition.Cover)",
          imagePlaceholder: "Navigate to Invoices screen",
          imageSrc: page35,
          hotspots: [
            { id: "e4t2-1", x: 50, y: 30, label: "OnSelect Navigation", description: "Set the Invoices icon to navigate to Screen_Invoices" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Set Items property of Table to the Filter formula below. You should see the vendor list populated and be able to filter by vendor name and date range. Sorting is automatically done by the Table control.",
          imagePlaceholder: "Table filter formula",
          imageSrc: page35,
          hotspots: [
            { id: "e4t2-2", x: 50, y: 65, label: "Filter Formula", description: "Apply the combined filter formula to the table's Items property" },
          ],
        },
      ],
      codeSnippets: [
        {
          id: "navigate-invoices",
          title: "Invoices Icon OnSelect",
          code: "Navigate(Screen_Invoices, ScreenTransition.Cover)",
          language: "powerfx",
          explanation: [
            { line: "Navigate(Screen_Invoices, ScreenTransition.Cover)", meaning: "Navigates to the Invoices screen with a Cover transition animation." },
          ],
        },
        {
          id: "filter-table",
          title: "Table Items – Combined Filter",
          code: "Filter(\n    Invoice,\n    Combo_VendorName.Selected.Value = \"All\" ||\n        ThisRecord.VendorName = Combo_VendorName.Selected.Value,\n    IsBlank(Date_From.SelectedDate) ||\n        ThisRecord.InvoiceDate >= Date_From.SelectedDate,\n    IsBlank(Date_To.SelectedDate) ||\n        ThisRecord.InvoiceDate <= Date_To.SelectedDate\n)",
          language: "powerfx",
          explanation: [
            { line: "Filter(Invoice, ...)", meaning: "Filters the Invoice table based on multiple conditions." },
            { line: "Combo_VendorName.Selected.Value = \"All\" || ...", meaning: "If 'All' is selected, show all vendors; otherwise filter by selected vendor." },
            { line: "IsBlank(Date_From.SelectedDate) || ...", meaning: "If no start date is set, include all records; otherwise only include records on or after the selected date." },
            { line: "IsBlank(Date_To.SelectedDate) || ...", meaning: "If no end date is set, include all records; otherwise only include records on or before the selected date." },
          ],
        },
      ],
    },

    // ==========================================
    // Exercise 5: Allow Users to Submit New Invoices
    // ==========================================
    {
      id: "ex5-intro",
      exerciseNumber: 5,
      title: "Allow Users to Submit New Invoices",
      subtitle: "Create a submission screen with Receipt Processor AI",
      steps: [],
      notes: "Users need to submit new invoices using Receipt Processor. This exercise creates a new screen, allows invoice upload, and automatically extracts information.\n\nObjectives: Use Receipt Processor to extract values from PDF, add a form for new invoice creation.\n\nEstimated time: 30 mins",
    },
    {
      id: "ex5-task1",
      exerciseNumber: 5,
      title: "Task 1: Duplicate the Existing Screen",
      subtitle: "Create a new screen based on the Invoices screen",
      steps: [
        {
          stepNumber: 1,
          instruction: "Duplicate Screen_Invoices by right-clicking it and selecting 'Duplicate Screen'. Rename the new screen to Screen_Submit.",
          imagePlaceholder: "Duplicate screen",
          imageSrc: page37,
          hotspots: [
            { id: "e5t1-1a", x: 25, y: 50, label: "Duplicate Screen", description: "Right-click and select Duplicate screen" },
            { id: "e5t1-1b", x: 25, y: 75, label: "Rename", description: "Rename to Screen_Submit" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Expand the Main Container and delete the controls inside (filter container and table).",
          imagePlaceholder: "Delete controls from main container",
          imageSrc: page38,
          hotspots: [
            { id: "e5t1-2", x: 25, y: 45, label: "Delete Contents", description: "Select and delete the filter bar and table from the duplicated screen" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Change Main Container's Direction to Horizontal.",
          imagePlaceholder: "Set direction to horizontal",
          imageSrc: page38,
          hotspots: [
            { id: "e5t1-3", x: 75, y: 65, label: "Direction: Horizontal", description: "Change container direction to Horizontal for side-by-side layout" },
          ],
        },
      ],
    },
    {
      id: "ex5-task2",
      exerciseNumber: 5,
      title: "Task 2: Adding Controls to the Screen",
      subtitle: "Add Receipt Processor, Form, and configure fields",
      steps: [
        {
          stepNumber: 1,
          instruction: "Select Main Container and add Receipt Processor control. Set Height = Parent.Height and FillPortions = 1.",
          imagePlaceholder: "Insert Receipt Processor",
          imageSrc: page39,
          hotspots: [
            { id: "e5t2-1", x: 35, y: 40, label: "Receipt Processor", description: "Insert a Receipt Processor control for AI document scanning" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Add a new Vertical Container into the Main Container (beside the Receipt Processor).",
          imagePlaceholder: "Add vertical container",
          imageSrc: page40,
          hotspots: [
            { id: "e5t2-2", x: 20, y: 70, label: "Vertical Container", description: "Add a container for the form controls" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Add a new Form into the Vertical Container. Select Edit form type, then point the Data Source to Invoice.",
          imagePlaceholder: "Add edit form",
          imageSrc: page40,
          hotspots: [
            { id: "e5t2-3", x: 35, y: 55, label: "Edit Form", description: "Insert an Edit form for data entry" },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Set Form Data Source to Invoice. Change number of Columns to 1.",
          imagePlaceholder: "Form data source config",
          imageSrc: page41,
          hotspots: [
            { id: "e5t2-4a", x: 40, y: 30, label: "Invoice Data Source", description: "Point the form to the Invoice table" },
            { id: "e5t2-4b", x: 75, y: 55, label: "Columns: 1", description: "Set to single column layout" },
          ],
        },
        {
          stepNumber: 5,
          instruction: "Edit Fields to only keep these 4: VendorName, InvoiceId, Amount, InvoiceDate.",
          imagePlaceholder: "Select form fields",
          imageSrc: page42,
          hotspots: [
            { id: "e5t2-5", x: 30, y: 40, label: "4 Fields Only", description: "Keep VendorName, InvoiceId, Amount, InvoiceDate" },
          ],
        },
        {
          stepNumber: 6,
          instruction: "Unlock Invoice Date Field and delete Hours, Minutes and Separator controls. Replace error values (HourValue, MinuteValue, Y property references) with 0.",
          imagePlaceholder: "Fix InvoiceDate card",
          imageSrc: page42,
          hotspots: [
            { id: "e5t2-6", x: 60, y: 60, label: "Unlock & Clean Up", description: "Unlock the date card and remove time-related controls" },
          ],
        },
        {
          stepNumber: 7,
          instruction: "Fix any remaining errors by replacing broken property references with 0. Value(HourValue1.Selected.Value) → 0, Value(MinuteValue1.Selected.Value) → 0, HourValue1.Y + HourValue1.Height → 0.",
          imagePlaceholder: "Fix error values",
          imageSrc: page43,
          hotspots: [
            { id: "e5t2-7", x: 50, y: 70, label: "Replace with 0", description: "Replace all broken references with 0 to fix errors" },
          ],
        },
      ],
    },
    {
      id: "ex5-task3",
      exerciseNumber: 5,
      title: "Task 3: Extracting Values from Receipt Processor",
      subtitle: "Wire up AI-extracted values to the form fields",
      steps: [
        {
          stepNumber: 1,
          instruction: "Unlock VendorName Card. Set Default property to: ReceiptProcessor1.MerchantName. Set Required to true.",
          imagePlaceholder: "VendorName extraction",
          imageSrc: page44,
          hotspots: [
            { id: "e5t3-1", x: 55, y: 30, label: "Default: MerchantName", description: "Auto-populate vendor from scanned receipt" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Unlock InvoiceId Card. Set Default property to the formula below to extract invoice number from detected text. Set Required to true.",
          imagePlaceholder: "InvoiceId extraction formula",
          imageSrc: page45,
          hotspots: [
            { id: "e5t3-2", x: 55, y: 35, label: "Invoice ID Formula", description: "Extract invoice number from detected text" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Unlock Amount Card. Set Default property to: ReceiptProcessor1.Total. Set Required to true.",
          imagePlaceholder: "Amount extraction",
          imageSrc: page45,
          hotspots: [
            { id: "e5t3-3", x: 55, y: 70, label: "Default: Total", description: "Auto-populate amount from scanned receipt" },
          ],
        },
        {
          stepNumber: 4,
          instruction: "Unlock InvoiceDate Card. Set Default property to: ReceiptProcessor1.TransactionDate. Set Required to true.",
          imagePlaceholder: "InvoiceDate extraction",
          imageSrc: page46,
          hotspots: [
            { id: "e5t3-4", x: 55, y: 20, label: "Default: TransactionDate", description: "Auto-populate date from scanned receipt" },
          ],
        },
        {
          stepNumber: 5,
          instruction: "Change OnChange property of the Receipt Processor to: NewForm(Form1); — This resets the form when a new receipt is scanned. Test with sample invoices to verify auto-population.",
          imagePlaceholder: "Receipt Processor OnChange and test",
          imageSrc: page47,
          hotspots: [
            { id: "e5t3-5", x: 50, y: 50, label: "Auto-populated Form", description: "The form should automatically fill with values from the scanned invoice" },
          ],
        },
      ],
      codeSnippets: [
        {
          id: "vendor-default",
          title: "VendorName Default Property",
          code: "ReceiptProcessor1.MerchantName",
          language: "powerfx",
          explanation: [
            { line: "ReceiptProcessor1.MerchantName", meaning: "Gets the merchant/vendor name automatically detected by the Receipt Processor AI from the scanned document." },
          ],
        },
        {
          id: "invoiceid-default",
          title: "InvoiceId Default – Extract from Detected Text",
          code: "With(\n    {\n        DetectedText: First(\n            Filter(\n                ReceiptProcessor1.DetectedText,\n                \"Invoice Number\" in Value\n            )\n        ).Value\n    },\n    Trim(\n        Substitute(DetectedText, \"Invoice Number: \", \"\")\n    )\n)",
          language: "powerfx",
          explanation: [
            { line: "Filter(ReceiptProcessor1.DetectedText, \"Invoice Number\" in Value)", meaning: "Searches through all detected text to find the line containing 'Invoice Number'." },
            { line: "Substitute(DetectedText, \"Invoice Number: \", \"\")", meaning: "Removes the label prefix to extract just the invoice number value." },
            { line: "Trim(...)", meaning: "Removes any leading/trailing whitespace from the extracted value." },
          ],
        },
        {
          id: "amount-default",
          title: "Amount Default Property",
          code: "ReceiptProcessor1.Total",
          language: "powerfx",
          explanation: [
            { line: "ReceiptProcessor1.Total", meaning: "Gets the total amount automatically detected by the Receipt Processor AI from the scanned invoice." },
          ],
        },
        {
          id: "date-default",
          title: "InvoiceDate Default Property",
          code: "ReceiptProcessor1.TransactionDate",
          language: "powerfx",
          explanation: [
            { line: "ReceiptProcessor1.TransactionDate", meaning: "Gets the transaction date automatically detected by the Receipt Processor AI from the scanned invoice." },
          ],
        },
        {
          id: "onchange-receipt",
          title: "Receipt Processor OnChange",
          code: "NewForm(Form1);",
          language: "powerfx",
          explanation: [
            { line: "NewForm(Form1);", meaning: "Resets the form to a new/blank state whenever a new receipt is scanned, preparing it for the extracted values." },
          ],
        },
      ],
    },
    {
      id: "ex5-task4",
      exerciseNumber: 5,
      title: "Task 4: Submitting Extracted Values",
      subtitle: "Add a Submit button to save the invoice",
      steps: [
        {
          stepNumber: 1,
          instruction: "Add a Button control below the form. Change its Text to 'Submit'.",
          imagePlaceholder: "Add submit button",
          imageSrc: page48,
          hotspots: [
            { id: "e5t4-1a", x: 30, y: 40, label: "Insert > Button", description: "Add a Button control" },
            { id: "e5t4-1b", x: 75, y: 70, label: "Text: Submit", description: "Change button text to Submit" },
          ],
        },
        {
          stepNumber: 2,
          instruction: "Set OnSelect property of Submit button to: SubmitForm(Form1); ResetForm(Form1); Reset(ReceiptProcessor1);",
          imagePlaceholder: "Submit button OnSelect",
          imageSrc: page49,
          hotspots: [
            { id: "e5t4-2", x: 50, y: 25, label: "OnSelect Formula", description: "Submit the form, reset form and receipt processor" },
          ],
        },
        {
          stepNumber: 3,
          instruction: "Set DisplayMode property of Submit button to: If(Form1.Valid, DisplayMode.Edit, DisplayMode.Disabled) — This disables the button until all required fields are filled.",
          imagePlaceholder: "DisplayMode formula",
          imageSrc: page49,
          hotspots: [
            { id: "e5t4-3", x: 50, y: 65, label: "DisplayMode Formula", description: "Button is disabled until form is valid" },
          ],
        },
      ],
      codeSnippets: [
        {
          id: "submit-form",
          title: "Submit Button OnSelect",
          code: "SubmitForm(Form1);\nResetForm(Form1);\nReset(ReceiptProcessor1);",
          language: "powerfx",
          explanation: [
            { line: "SubmitForm(Form1);", meaning: "Submits the form data to the Invoice table in Dataverse." },
            { line: "ResetForm(Form1);", meaning: "Clears the form fields after successful submission." },
            { line: "Reset(ReceiptProcessor1);", meaning: "Clears the Receipt Processor so a new invoice can be scanned." },
          ],
        },
        {
          id: "submit-displaymode",
          title: "Submit Button DisplayMode",
          code: "If(Form1.Valid, DisplayMode.Edit, DisplayMode.Disabled)",
          language: "powerfx",
          explanation: [
            { line: "Form1.Valid", meaning: "Checks if all required fields in the form have valid values." },
            { line: "DisplayMode.Edit", meaning: "If the form is valid, the button is enabled and clickable." },
            { line: "DisplayMode.Disabled", meaning: "If the form is not valid, the button appears greyed out and cannot be clicked." },
          ],
        },
      ],
    },

    // ==========================================
    // Exercise 6: Creating Message and Loading Popups using Components
    // ==========================================
    {
      id: "ex6-intro",
      exerciseNumber: 6,
      title: "Creating Message and Loading Popups using Components",
      subtitle: "Build reusable message and loading popup components",
      steps: [],
      notes: "Utilising components to create reusable message and loading popups.\n\nObjectives: Understand the use of components and custom properties.\n\nEstimated time: 20 mins\n\nNote: This exercise continues beyond what is covered here. Additional tasks include creating custom component properties, adding controls to the component, and integrating them into the submission screen.",
    },
  ],
};
