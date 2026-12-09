export const INQUIRY_SERVICES = [
  "Exhibition stand design",
  "Trade show graphics",
  "2D/3D motion design",
  "Branding",
  "Web & UI/UX",
  "Digital marketing",
] as const;

export const INQUIRY_PROJECT_SIZES = [
  {
    name: "Small",
    description: "A focused design or single deliverable",
  },
  {
    name: "Medium",
    description: "A few connected assets or deliverables",
  },
  {
    name: "Large",
    description: "A complete brand, event, or campaign",
  },
] as const;
