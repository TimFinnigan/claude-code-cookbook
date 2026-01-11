import Hero from "@/components/Hero";
import PricingSection from "@/components/PricingSection";
import ProjectCard from "@/components/ProjectCard";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

const featuredProjects = [
  {
    title: "CLI Task Manager",
    description: "Build a powerful command-line task manager with natural language processing, due dates, priorities, and persistent storage using Claude Code.",
    difficulty: "Beginner" as const,
    timeEstimate: "1-2 hours",
    tags: ["CLI", "Productivity", "Data Storage"],
  },
  {
    title: "Automated Code Reviewer",
    description: "Create an intelligent code review assistant that analyzes pull requests, suggests improvements, and enforces coding standards automatically.",
    difficulty: "Intermediate" as const,
    timeEstimate: "2-3 hours",
    tags: ["Git", "Code Quality", "Automation"],
  },
  {
    title: "API Documentation Generator",
    description: "Generate comprehensive API documentation from your codebase, including endpoint descriptions, request/response examples, and error handling.",
    difficulty: "Intermediate" as const,
    timeEstimate: "2-4 hours",
    tags: ["Documentation", "API", "Developer Tools"],
  },
];

const testimonials = [
  {
    quote: "This cookbook transformed how I use Claude Code. The project ideas are incredibly practical and well-thought-out.",
    author: "Sarah K.",
    role: "Senior Developer",
  },
  {
    quote: "Finally, a resource that shows real-world applications of Claude Code. Worth every penny!",
    author: "Mike R.",
    role: "Full Stack Engineer",
  },
  {
    quote: "The step-by-step guides made it easy to implement complex automation workflows. Highly recommend!",
    author: "Lisa M.",
    role: "DevOps Lead",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Featured Free Ideas */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Free Project Ideas</h2>
              <p className="text-gray-600">Get started with these sample projects from the cookbook</p>
            </div>
            <Link
              href="/free-ideas"
              className="hidden sm:inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-medium transition-colors"
            >
              View all free ideas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>

          <div className="sm:hidden text-center">
            <Link
              href="/free-ideas"
              className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-medium transition-colors"
            >
              View all free ideas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* What You'll Learn */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What You&apos;ll Build</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From productivity tools to complex automation systems, the cookbook covers it all
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "CLI Tools", count: "12+", desc: "Command-line applications for developers" },
              { title: "Automation", count: "15+", desc: "Workflow automation and scripting" },
              { title: "DevOps", count: "10+", desc: "CI/CD, deployment, and infrastructure" },
              { title: "Productivity", count: "13+", desc: "Tools to boost your daily workflow" },
            ].map((category) => (
              <div key={category.title} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="text-3xl font-bold text-orange-500 mb-2">{category.count}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{category.title}</h3>
                <p className="text-gray-600 text-sm">{category.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Developers Are Saying</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className="bg-gray-50 rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">&ldquo;{testimonial.quote}&rdquo;</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PricingSection />

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Supercharge Your Development?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Join hundreds of developers who are building amazing things with Claude Code.
          </p>
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            Get the Cookbook Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
