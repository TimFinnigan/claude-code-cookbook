"use client";

import { Check, BookOpen, Download, RefreshCw, MessageSquare } from "lucide-react";

export default function PricingSection() {
  const handleCheckout = async () => {
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Error creating checkout session. Please try again.");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Error creating checkout session. Please try again.");
    }
  };

  const features = [
    { icon: BookOpen, text: "50+ detailed project ideas" },
    { icon: Download, text: "Instant PDF download" },
    { icon: RefreshCw, text: "Free lifetime updates" },
    { icon: MessageSquare, text: "Community access" },
  ];

  const included = [
    "Step-by-step project guides",
    "Best practices & tips",
    "Code templates & snippets",
    "Difficulty ratings & time estimates",
    "Real-world use cases",
    "Prompt engineering techniques",
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Get the Complete Cookbook
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to become a Claude Code power user, in one comprehensive workbook.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 border-2 border-orange-200 shadow-xl">
            {/* Price */}
            <div className="text-center mb-8">
              <div className="inline-flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-bold text-gray-900">$29</span>
                <span className="text-gray-500 line-through">$49</span>
              </div>
              <p className="text-orange-600 font-medium">Launch price - 40% off</p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature) => (
                <div key={feature.text} className="flex items-center gap-2 text-gray-700">
                  <feature.icon className="w-5 h-5 text-orange-500 flex-shrink-0" />
                  <span className="text-sm">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={handleCheckout}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-lg font-semibold text-lg transition-colors mb-6"
            >
              Buy Now - Instant Access
            </button>

            {/* What's Included */}
            <div className="border-t border-orange-200 pt-6">
              <h4 className="font-semibold text-gray-900 mb-4">What&apos;s Included:</h4>
              <ul className="space-y-2">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Guarantee */}
          <p className="text-center text-gray-500 text-sm mt-6">
            30-day money-back guarantee. No questions asked.
          </p>
        </div>
      </div>
    </section>
  );
}
