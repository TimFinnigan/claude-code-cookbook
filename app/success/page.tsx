import { CheckCircle, Download, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Purchase Successful | The Claude Code Cookbook",
  description: "Thank you for purchasing The Claude Code Cookbook!",
};

export default function SuccessPage() {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Success Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>

        {/* Success Message */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Thank You for Your Purchase!
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Your copy of The Claude Code Cookbook is ready for download.
          You&apos;ll also receive a confirmation email shortly.
        </p>

        {/* Download Button */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Download Your Cookbook
          </h2>
          <p className="text-gray-600 mb-6">
            Click the button below to download your PDF. Save it somewhere safe -
            you can re-download it anytime from this link.
          </p>
          <a
            href="/downloads/claude-code-cookbook.pdf"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors"
          >
            <Download className="w-5 h-5" />
            Download PDF
          </a>
        </div>

        {/* What's Next */}
        <div className="bg-gray-100 rounded-xl p-8 text-left">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">What&apos;s Next?</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <ArrowRight className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
              <span>Browse the table of contents and pick your first project</span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
              <span>Start with beginner projects if you&apos;re new to Claude Code</span>
            </li>
            <li className="flex items-start gap-2">
              <ArrowRight className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
              <span>Join our community to share your builds and get help</span>
            </li>
          </ul>
        </div>

        {/* Back Home Link */}
        <div className="mt-8">
          <Link
            href="/"
            className="text-orange-500 hover:text-orange-600 font-medium transition-colors"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
