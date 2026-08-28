export interface ControlReference {
  name: string;
  description: string;
  commonUses: string[];
}

export interface ControlCategory {
  name: string;
  color: string;
  controls: ControlReference[];
}

export const controlsData: ControlCategory[] = [
  {
    name: "Input Controls",
    color: "green",
    controls: [
      {
        name: "Text Input",
        description: "A box where users type text, numbers, or data",
        commonUses: ["Search boxes", "Name fields", "Email entry"],
      },
      {
        name: "Date Picker",
        description: "Allows users to select a date from a calendar",
        commonUses: ["Booking dates", "Deadlines", "Birth dates"],
      },
      {
        name: "Button",
        description: "Triggers an action when clicked by user",
        commonUses: ["Submit forms", "Navigate screens", "Save data"],
      },
      {
        name: "Dropdown",
        description: "Lets users pick one option from a predefined list",
        commonUses: ["Country selection", "Status fields", "Categories"],
      },
    ],
  },
  {
    name: "Display Controls",
    color: "teal",
    controls: [
      {
        name: "Label",
        description: "Shows text, numbers, dates - users cannot edit it",
        commonUses: ["Titles", "Instructions", "Displaying results"],
      },
      {
        name: "Image",
        description: "Displays pictures, logos, or icons in your app",
        commonUses: ["Company logos", "Product photos", "User avatars"],
      },
      {
        name: "Gallery",
        description: "Shows multiple items from your data in a list or grid",
        commonUses: ["Product catalogs", "Employee directories", "Task lists"],
      },
      {
        name: "Rectangle",
        description: "A shape used for backgrounds and visual structure",
        commonUses: ["Headers", "Containers", "Dividers"],
      },
    ],
  },
  {
    name: "Form Controls",
    color: "purple",
    controls: [
      {
        name: "Edit Form",
        description: "Lets users create new records or edit existing ones",
        commonUses: ["Customer registration", "Update profile", "Add inventory"],
      },
      {
        name: "Display Form",
        description: "Shows all details of a record (read-only view)",
        commonUses: ["View customer details", "Order summaries", "Reports"],
      },
    ],
  },
];
