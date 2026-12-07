export const PROJECT_CATEGORIES = ["fullstack", "ai", "fullstack-ai"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  fullstack: "Full-Stack",
  ai: "AI",
  "fullstack-ai": "Full-Stack & AI",
};

/** Filter tabs shown above the project grid. Every project sits under exactly one of the two category tabs:
 *  AI holds anything with an AI feature (including "Full-Stack & AI" projects), Full-Stack holds the rest. */
export const PROJECT_TABS = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI" },
] as const;
export type ProjectTab = (typeof PROJECT_TABS)[number]["id"];

export const inTab = (category: ProjectCategory, tab: ProjectTab) =>
  tab === "all" || (tab === "fullstack" ? category === "fullstack" : category !== "fullstack");

const AI_TAGS = /^(openai|google gemini|gemini|langchain|rag|vapi|groq|claude|anthropic|llm|ai|pgvector|hugging ?face)$/i;
const BACKEND_TAGS = /^(node\.?js|express|fastapi|postgresql|mongodb|firebase|drizzle orm|prisma|django|supabase|mysql)$/i;

/** Use the saved category when there is one, otherwise work it out from the tags. */
export function resolveCategory(tags: readonly string[], saved?: string | null): ProjectCategory {
  if (saved && (PROJECT_CATEGORIES as readonly string[]).includes(saved)) return saved as ProjectCategory;
  const ai = tags.some((t) => AI_TAGS.test(t.trim()));
  const backend = tags.some((t) => BACKEND_TAGS.test(t.trim()));
  if (ai && backend) return "fullstack-ai";
  return ai ? "ai" : "fullstack";
}
