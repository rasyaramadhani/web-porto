import { CodeXml, GitBranch, PenTool, Sheet } from "lucide-react";
import { FaHtml5, FaCss3Alt, FaGitAlt, FaGithub } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { FigmaLogo, PythonLogo, WordLogo, ExcelLogo, CanvaLogo, PhotoshopLogo } from "./BrandLogos";

export const categories = [
  {
    title: "Web & Programming",
    icon: CodeXml,
    description: "Learning the foundations of web development, programming logic, and problem-solving.",
    tools: [
      {
        id: "html5", name: "HTML5", icon: FaHtml5, brandColor: "#e34f26", orbitGroup: "inner",
        shortDescription: "Structuring web pages",
        description: "Learning to organize a page with meaningful headings, links and forms that people can navigate with a keyboard.",
        learningTopics: ["Semantic HTML", "Forms", "Page Structure", "Accessibility"],
      },
      {
        id: "css", name: "CSS", icon: FaCss3Alt, brandColor: "#2699e6", orbitGroup: "inner",
        shortDescription: "Styling responsive layouts",
        description: "Exploring how spacing, typography and flexible layouts help a page adapt to different screens.",
        learningTopics: ["Flexbox", "Grid", "Media Queries", "Transitions"],
      },
      {
        id: "python", name: "Python", icon: PythonLogo, brandColor: "#4584b6", orbitGroup: "inner",
        shortDescription: "Practicing programming logic",
        description: "Learning to break a problem into smaller steps, write simple functions and check results with sample inputs.",
        learningTopics: ["Variables", "Loops", "Functions", "Lists"],
      },
    ],
  },
  {
    title: "Development Tools",
    icon: GitBranch,
    description: "Exploring development workflows, source code management, and collaborative programming tools.",
    tools: [
      {
        id: "git", name: "Git", icon: FaGitAlt, brandColor: "#f05032", orbitGroup: "inner",
        shortDescription: "Tracking changes in code",
        description: "Practicing how to record small changes, compare versions and try an idea on a separate branch.",
        learningTopics: ["Commits", "Branches", "Diffs", "Merging"],
      },
      {
        id: "github", name: "GitHub", icon: FaGithub, brandColor: "#fff", orbitGroup: "inner",
        shortDescription: "Exploring collaboration on code",
        description: "Learning how a team can share a repository, describe tasks and discuss proposed changes before merging them.",
        learningTopics: ["Repositories", "Issues", "Pull Requests", "README Files"],
      },
      {
        id: "vscode", name: "Visual Studio Code", icon: VscVscode, brandColor: "#23a8f2", orbitGroup: "outer",
        shortDescription: "Navigating and editing projects",
        description: "Exploring ways to find files, edit related pieces of code and follow a program through the debugger.",
        learningTopics: ["Editor Shortcuts", "Extensions", "Terminal", "Debugging"],
      },
    ],
  },
  {
    title: "Creative Design",
    icon: PenTool,
    description: "Exploring visual communication, interface design, digital graphics, and creative editing.",
    tools: [
      {
        id: "figma", name: "Figma", icon: FigmaLogo, brandColor: "#a259ff", orbitGroup: "outer",
        shortDescription: "Sketching interface ideas",
        description: "Exploring how wireframes, reusable components and simple prototypes can show the steps in a user journey.",
        learningTopics: ["Wireframes", "Auto Layout", "Components", "Prototyping"],
      },
      {
        id: "canva", name: "Canva", icon: CanvaLogo, brandColor: "#00c4cc", orbitGroup: "outer",
        shortDescription: "Composing visual messages",
        description: "Practicing how to combine type, images and color to make a poster or presentation easier to follow.",
        learningTopics: ["Typography", "Color Palettes", "Poster Layout", "Presentations"],
      },
      {
        id: "photoshop", name: "Adobe Photoshop", icon: PhotoshopLogo, brandColor: "#31a8ff", orbitGroup: "outer",
        shortDescription: "Editing images in layers",
        description: "Exploring how selections, masks and adjustments can change one part of a photo while preserving the original.",
        learningTopics: ["Layers", "Selections", "Masks", "Color Adjustment"],
      },
    ],
  },
  {
    title: "Office Productivity",
    icon: Sheet,
    description: "Creating documents, organizing information, and working with spreadsheets and formulas.",
    tools: [
      {
        id: "word", name: "Microsoft Word", icon: WordLogo, brandColor: "#2364bc", orbitGroup: "outer",
        shortDescription: "Organizing written documents",
        description: "Learning to structure reports with consistent headings, page numbers and tables that make information easy to find.",
        learningTopics: ["Styles", "Page Layout", "Tables", "Table of Contents"],
      },
      {
        id: "excel", name: "Microsoft Excel", icon: ExcelLogo, brandColor: "#168450", orbitGroup: "outer",
        shortDescription: "Working with spreadsheets",
        description: "Exploring spreadsheet management, data organization, formulas, and simple financial calculations.",
        learningTopics: ["Formulas", "Data Organization", "Financial Tracking", "Calendar Creation"],
      },
    ],
  },
].map((category) => ({
  ...category,
  tools: category.tools.map((tool) => ({ ...tool, category: category.title })),
}));

const tools = categories.flatMap((category) => category.tools);
export const rings = ["inner", "outer"].map((group) => tools.filter((tool) => tool.orbitGroup === group));
