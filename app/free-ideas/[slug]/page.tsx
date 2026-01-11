import { getAllProjectIdeas, getProjectIdeaBySlug } from "@/lib/markdown";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, BarChart3, Tag } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const difficultyColors = {
  Beginner: "bg-green-100 text-green-700",
  Intermediate: "bg-yellow-100 text-yellow-700",
  Advanced: "bg-red-100 text-red-700",
};

export async function generateStaticParams() {
  const ideas = getAllProjectIdeas();
  return ideas.map((idea) => ({
    slug: idea.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const idea = getProjectIdeaBySlug(slug);

  if (!idea) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${idea.title} | The Claude Code Cookbook`,
    description: idea.description,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const idea = getProjectIdeaBySlug(slug);

  if (!idea) {
    notFound();
  }

  // Simple markdown to HTML conversion for the content
  const contentHtml = idea.content
    .split("\n\n")
    .map((paragraph) => {
      // Handle headers
      if (paragraph.startsWith("### ")) {
        return `<h3 class="text-lg font-semibold text-gray-900 mt-6 mb-3">${paragraph.slice(4)}</h3>`;
      }
      if (paragraph.startsWith("## ")) {
        return `<h2 class="text-xl font-semibold text-gray-900 mt-8 mb-4">${paragraph.slice(3)}</h2>`;
      }
      if (paragraph.startsWith("# ")) {
        return `<h1 class="text-2xl font-bold text-gray-900 mt-8 mb-4">${paragraph.slice(2)}</h1>`;
      }

      // Handle lists
      if (paragraph.includes("\n- ")) {
        const items = paragraph.split("\n- ").filter(Boolean);
        const listItems = items.map((item, i) =>
          i === 0 && !paragraph.startsWith("- ")
            ? `<p class="text-gray-700 mb-2">${item}</p>`
            : `<li class="text-gray-600">${item}</li>`
        ).join("");
        return `<ul class="list-disc list-inside space-y-1 mb-4">${listItems}</ul>`;
      }
      if (paragraph.startsWith("- ")) {
        const items = paragraph.split("\n- ").map(item => item.replace(/^- /, ""));
        return `<ul class="list-disc list-inside space-y-1 mb-4">${items.map(item => `<li class="text-gray-600">${item}</li>`).join("")}</ul>`;
      }

      // Handle numbered lists
      if (/^\d+\./.test(paragraph)) {
        const items = paragraph.split(/\n\d+\.\s/).filter(Boolean);
        return `<ol class="list-decimal list-inside space-y-1 mb-4">${items.map(item => `<li class="text-gray-600">${item.replace(/^\d+\.\s/, "")}</li>`).join("")}</ol>`;
      }

      // Regular paragraphs
      if (paragraph.trim()) {
        return `<p class="text-gray-700 mb-4">${paragraph}</p>`;
      }
      return "";
    })
    .join("");

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/free-ideas"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Free Ideas
        </Link>

        {/* Header */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
          <div className="flex items-start justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">{idea.title}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[idea.difficulty]}`}>
              {idea.difficulty}
            </span>
          </div>

          <p className="text-lg text-gray-600 mb-6">{idea.description}</p>

          <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{idea.timeEstimate}</span>
            </div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              <span>{idea.difficulty}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {idea.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 p-8">
          <div
            className="prose prose-gray max-w-none"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </div>

        {/* CTA */}
        <div className="mt-8 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Want 50+ More Project Ideas?</h2>
          <p className="text-orange-100 mb-6">
            Get the complete Claude Code Cookbook with detailed guides, prompts, and best practices.
          </p>
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-orange-600 px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Get the Full Cookbook
          </Link>
        </div>
      </div>
    </div>
  );
}
