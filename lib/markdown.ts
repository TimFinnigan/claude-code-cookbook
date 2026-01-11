import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface ProjectIdea {
  slug: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  timeEstimate: string;
  tags: string[];
  content: string;
}

const ideasDirectory = path.join(process.cwd(), "content/free-ideas");

export function getAllProjectIdeas(): ProjectIdea[] {
  if (!fs.existsSync(ideasDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(ideasDirectory);
  const allIdeas = fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(ideasDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || "Untitled",
        description: data.description || "",
        difficulty: data.difficulty || "Beginner",
        timeEstimate: data.timeEstimate || "Unknown",
        tags: data.tags || [],
        content,
      } as ProjectIdea;
    });

  return allIdeas;
}

export function getProjectIdeaBySlug(slug: string): ProjectIdea | null {
  const fullPath = path.join(ideasDirectory, `${slug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title || "Untitled",
    description: data.description || "",
    difficulty: data.difficulty || "Beginner",
    timeEstimate: data.timeEstimate || "Unknown",
    tags: data.tags || [],
    content,
  };
}
