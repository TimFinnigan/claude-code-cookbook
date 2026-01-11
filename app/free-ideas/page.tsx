import ProjectCard from "@/components/ProjectCard";
import { getAllProjectIdeas } from "@/lib/markdown";
import { Lightbulb } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Free Project Ideas | The Claude Code Cookbook",
  description: "Browse our collection of free Claude Code project ideas. Get started with hands-on tutorials and build amazing things.",
};

export default function FreeIdeasPage() {
  const ideas = getAllProjectIdeas();

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-4">
            <Lightbulb className="w-8 h-8 text-orange-500" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Free Project Ideas</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get a taste of what&apos;s in the full cookbook with these free project ideas.
            Each one includes step-by-step guidance for building with Claude Code.
          </p>
        </div>

        {/* Ideas Grid */}
        {ideas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {ideas.map((idea) => (
              <ProjectCard
                key={idea.slug}
                slug={idea.slug}
                title={idea.title}
                description={idea.description}
                difficulty={idea.difficulty}
                timeEstimate={idea.timeEstimate}
                tags={idea.tags}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200 mb-12">
            <p className="text-gray-500">No free ideas available yet. Check back soon!</p>
          </div>
        )}

        {/* Upsell */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Want More?</h2>
          <p className="text-orange-100 mb-6 max-w-xl mx-auto">
            The complete cookbook contains 50+ project ideas across categories like CLI tools,
            automation, DevOps, and productivity. Get instant access today.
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
