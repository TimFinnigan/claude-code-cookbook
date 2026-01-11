import Link from "next/link";
import { ArrowRight, Sparkles, Code, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-orange-50 py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>50+ Project Ideas Inside</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Master AI-Powered Development with{" "}
            <span className="text-orange-500">Claude Code</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            A comprehensive digital workbook packed with project ideas, step-by-step tutorials,
            and best practices to supercharge your development workflow with Claude Code.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/#pricing"
              className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
            >
              Get the Cookbook
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/free-ideas"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg border border-gray-300 transition-colors"
            >
              Browse Free Ideas
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Code className="w-5 h-5 text-orange-500" />
              <span>50+ Projects</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Zap className="w-5 h-5 text-orange-500" />
              <span>Instant Download</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Sparkles className="w-5 h-5 text-orange-500" />
              <span>Free Updates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
