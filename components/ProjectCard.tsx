import { Clock, BarChart3, Tag, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ProjectCardProps {
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  timeEstimate: string;
  tags: string[];
  slug?: string;
}

const difficultyColors = {
  Beginner: "bg-green-100 text-green-700",
  Intermediate: "bg-yellow-100 text-yellow-700",
  Advanced: "bg-red-100 text-red-700",
};

export default function ProjectCard({
  title,
  description,
  difficulty,
  timeEstimate,
  tags,
  slug,
}: ProjectCardProps) {
  const content = (
    <>
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${difficultyColors[difficulty]}`}>
          {difficulty}
        </span>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{timeEstimate}</span>
        </div>
        <div className="flex items-center gap-1">
          <BarChart3 className="w-4 h-4" />
          <span>{difficulty}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
          >
            <Tag className="w-3 h-3" />
            {tag}
          </span>
        ))}
      </div>

      {slug && (
        <div className="flex items-center gap-1 text-orange-500 font-medium text-sm mt-auto pt-2 border-t border-gray-100">
          <span>View Project</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      )}
    </>
  );

  if (slug) {
    return (
      <Link
        href={`/free-ideas/${slug}`}
        className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-orange-200 transition-all duration-200 flex flex-col"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-orange-200 transition-all duration-200">
      {content}
    </div>
  );
}
