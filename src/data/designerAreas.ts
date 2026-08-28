export interface DesignerArea {
  id: number;
  name: string;
  description: string;
  tips: string[];
  properties?: string[];
}

export const designerAreas: DesignerArea[] = [
  {
    id: 1,
    name: "Left Command Bar",
    description: "Quick access to essential app-building actions",
    tips: [
      "Click 'Back' to return to Power Apps home",
      "Use Undo (Ctrl+Z) and Redo (Ctrl+Y) to reverse changes",
      "Click '+ Insert' to add new controls to your screen",
      "Use 'Add data' to connect to data sources",
    ],
  },
  {
    id: 2,
    name: "Right Command Bar",
    description: "App preview, sharing, and publishing options",
    tips: [
      "Click the Play button to preview your app",
      "Use 'Share' to give others access to your app",
      "Click 'Save' frequently to avoid losing work",
      "'Publish' makes your app available to users",
    ],
  },
  {
    id: 3,
    name: "Tree View",
    description: "Hierarchical view of all screens and controls",
    tips: [
      "Click on any control to select it on the canvas",
      "Drag controls to reorder them in the hierarchy",
      "Use 'Screens' tab to see all app screens",
      "Use 'Components' tab for reusable components",
    ],
  },
  {
    id: 4,
    name: "Formula Bar",
    description: "Enter Power Fx formulas for control properties",
    tips: [
      "Shows the currently selected property",
      "Use IntelliSense for formula suggestions",
      "Click the 'fx' icon to expand the formula bar",
      "Properties can be static values or formulas",
    ],
    properties: ["Fill", "Text", "OnSelect", "Visible", "Items"],
  },
  {
    id: 5,
    name: "Left Sidebar",
    description: "Quick access panels for different app elements",
    tips: [
      "Tree view shows all controls hierarchically",
      "Insert panel for adding new controls",
      "Data panel shows connected data sources",
      "Media panel for images and videos",
    ],
  },
  {
    id: 6,
    name: "Canvas Area",
    description: "The main design surface where you build your app",
    tips: [
      "Drag and drop controls from Insert panel",
      "Click and drag to reposition controls",
      "Use corner handles to resize controls",
      "Hold Shift while resizing to maintain aspect ratio",
    ],
  },
  {
    id: 7,
    name: "Control Selection",
    description: "Visual indicators for selected controls",
    tips: [
      "Blue border indicates selected control",
      "Drag corner handles to resize",
      "Drag center handles to stretch",
      "Click away to deselect",
    ],
  },
  {
    id: 8,
    name: "Properties Panel",
    description: "Configure all settings for the selected control",
    tips: [
      "Use 'Properties' tab for common settings",
      "Use 'Advanced' tab for all properties",
      "Click the lock icon to prevent changes",
      "Search for specific properties using the search box",
    ],
    properties: [
      "Fill - Background color",
      "Color - Text color",
      "Font - Font family",
      "FontSize - Text size",
      "FontWeight - Bold/Normal",
      "X, Y - Position",
      "Width, Height - Size",
      "BorderColor - Border color",
      "BorderThickness - Border width",
      "Visible - Show/Hide",
      "DisplayMode - Edit/View/Disabled",
    ],
  },
  {
    id: 9,
    name: "App Settings",
    description: "Configure app-level settings and options",
    tips: [
      "Set app name and icon",
      "Configure screen size and orientation",
      "Manage app permissions",
      "Enable/disable features like offline mode",
    ],
  },
  {
    id: 10,
    name: "Screen Tabs",
    description: "Navigate between different screens in your app",
    tips: [
      "Click a tab to switch to that screen",
      "Right-click for screen options",
      "Drag tabs to reorder screens",
      "Click '+' to add a new screen",
    ],
  },
  {
    id: 11,
    name: "Zoom Controls",
    description: "Adjust the canvas view size",
    tips: [
      "Use slider to zoom in/out",
      "Click 'Fit to window' for optimal view",
      "Use Ctrl+Mouse wheel to zoom",
      "Recommended: 100% for accurate sizing",
    ],
  },
];
