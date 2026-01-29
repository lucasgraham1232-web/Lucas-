"use client";

import { useState } from "react";

// Icons as simple SVG components
const CheckIcon = () => (
  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const PlayIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const StarIcon = () => (
  <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

// FAQ Accordion Component
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full py-6 flex justify-between items-center text-left hover:text-orange-500 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold text-lg">{question}</span>
        <span className={`transform transition-transform ${isOpen ? "rotate-180" : ""}`}>
          <ChevronDownIcon />
        </span>
      </button>
      {isOpen && (
        <div className="pb-6 text-gray-600 leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const bookCallUrl = "#book-call"; // Replace with your actual Calendly or booking link

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-slate-900">
              <span className="gradient-text">ChallengeFunnel</span>Pro
            </div>
            <a
              href={bookCallUrl}
              className="cta-button text-white font-semibold py-2 px-6 rounded-full text-sm"
            >
              Book Your Free Call
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            {/* Social Proof Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-full px-4 py-2 mb-8">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold">J</div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold">M</div>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-bold">S</div>
              </div>
              <span className="text-sm text-slate-700">
                <span className="font-semibold">127+ coaches</span> scaled their business this year
              </span>
            </div>

            {/* Main Headline - Speaks to transformation */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Stop Trading Time for Money.{" "}
              <span className="gradient-text">
                Start Selling One-to-Many.
              </span>
            </h1>

            {/* Subheadline - Clarifies the mechanism */}
            <p className="text-xl sm:text-2xl text-slate-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              We build <span className="font-semibold text-slate-800">challenge funnels</span> that convert and nurture your leads at scale—so you can enroll more clients <span className="font-semibold text-slate-800">without</span> spending hours on sales calls.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href={bookCallUrl}
                className="cta-button pulse-glow text-white font-bold py-4 px-8 rounded-full text-lg flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Book Your Free Strategy Call
                <ArrowRightIcon />
              </a>
              <a
                href="#how-it-works"
                className="flex items-center gap-2 text-slate-600 hover:text-orange-500 transition-colors font-medium"
              >
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                  <PlayIcon />
                </div>
                See How It Works
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span>No long-term contracts</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span>Results in 30 days</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span>Done-for-you setup</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section - Loss Aversion */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-orange-400 font-semibold mb-4 uppercase tracking-wide">The Problem</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              You&apos;re Working Harder, Not Smarter
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              While you&apos;re stuck on endless discovery calls and manually nurturing leads, your competitors are scaling with automated systems.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Exhausting 1:1 Sales",
                description: "You spend 20+ hours per week on discovery calls, only to have 70% of prospects ghost you or say \"I'll think about it.\"",
                stat: "20+ hrs/week",
                statLabel: "lost to unqualified calls"
              },
              {
                title: "Leads Going Cold",
                description: "By the time you follow up manually, your leads have already moved on to a competitor who responded faster.",
                stat: "78%",
                statLabel: "of leads buy from first responder"
              },
              {
                title: "Revenue Ceiling",
                description: "Your income is capped by the number of hours you can work. There's only one of you—and you're burning out.",
                stat: "$10-15K/mo",
                statLabel: "ceiling without systems"
              }
            ].map((problem, index) => (
              <div key={index} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
                <div className="text-4xl font-bold text-orange-400 mb-2">{problem.stat}</div>
                <div className="text-sm text-slate-400 mb-4">{problem.statLabel}</div>
                <h3 className="text-xl font-bold mb-3">{problem.title}</h3>
                <p className="text-slate-400">{problem.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-2xl font-semibold text-slate-300">
              Every day without a system costs you{" "}
              <span className="text-orange-400">$500-2,000</span> in lost revenue.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold mb-4 uppercase tracking-wide">The Solution</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Challenge Funnels That <span className="gradient-text">Sell While You Sleep</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              A proven system that attracts, qualifies, and converts your ideal clients—automatically. Turn cold leads into paying customers without the endless hustle.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-8">
                {[
                  {
                    title: "Attract with Value, Not Hype",
                    description: "Your challenge delivers real transformation upfront. Participants get results before they buy—building trust that converts at 2-3x industry rates."
                  },
                  {
                    title: "Nurture at Scale with Automation",
                    description: "Strategic email sequences, SMS reminders, and retargeting ads keep your leads engaged 24/7—without you lifting a finger."
                  },
                  {
                    title: "Convert Through Experience",
                    description: "By day 5, participants have experienced your coaching style and seen real results. The sale becomes a natural next step, not a hard close."
                  },
                  {
                    title: "Rinse and Repeat",
                    description: "Launch your challenge monthly or run it evergreen. Either way, you have a predictable system that brings in qualified leads consistently."
                  }
                ].map((solution, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{solution.title}</h3>
                      <p className="text-slate-600">{solution.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-orange-50 rounded-3xl p-8 lg:p-12">
              <div className="text-center">
                <div className="text-6xl font-extrabold gradient-text mb-4">3-5x</div>
                <div className="text-xl font-semibold text-slate-900 mb-2">Higher Conversion Rates</div>
                <p className="text-slate-600 mb-8">
                  Challenge funnels consistently outperform webinars, lead magnets, and cold outreach combined.
                </p>
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="text-2xl font-bold text-slate-900">40-60%</div>
                    <div className="text-sm text-slate-500">Challenge completion rate</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="text-2xl font-bold text-slate-900">15-25%</div>
                    <div className="text-sm text-slate-500">Conversion to paid offer</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="text-2xl font-bold text-slate-900">$50-150</div>
                    <div className="text-sm text-slate-500">Average cost per client</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="text-2xl font-bold text-slate-900">5-7 days</div>
                    <div className="text-sm text-slate-500">Lead to customer</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold mb-4 uppercase tracking-wide">Real Results</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              What Coaches Achieve With Our Funnels
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { stat: "$127K", label: "Average 90-day revenue increase", subtext: "From a single challenge launch" },
              { stat: "80%", label: "Reduction in sales call time", subtext: "Pre-qualified leads only" },
              { stat: "3.2x", label: "ROI on ad spend", subtext: "Industry average is 1.5x" },
              { stat: "47%", label: "Email open rates", subtext: "3x industry average" }
            ].map((result, index) => (
              <div key={index} className="card-hover bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="text-4xl lg:text-5xl font-extrabold gradient-text mb-3">{result.stat}</div>
                <div className="font-semibold text-slate-900 mb-2">{result.label}</div>
                <div className="text-sm text-slate-500">{result.subtext}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-orange-400 font-semibold mb-4 uppercase tracking-wide">How It Works</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Your Path to Freedom in <span className="text-orange-400">3 Simple Steps</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              We handle everything. You focus on what you do best—coaching.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Strategy Call",
                description: "We dive deep into your offer, audience, and goals. Together, we map out a challenge that positions you as the go-to expert in your niche.",
                details: ["Offer optimization", "Audience research", "Challenge structure", "Pricing strategy"]
              },
              {
                step: "02",
                title: "Done-For-You Build",
                description: "Our team builds everything: landing pages, email sequences, ad creatives, and automation workflows. You approve, we launch.",
                details: ["High-converting pages", "Email/SMS sequences", "Ad campaigns", "Full automation"]
              },
              {
                step: "03",
                title: "Launch & Scale",
                description: "We launch your challenge, optimize based on data, and scale what's working. Watch your calendar fill with qualified buyers.",
                details: ["Traffic management", "A/B testing", "Conversion optimization", "Scaling support"]
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                {index < 2 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-orange-500 to-transparent -translate-x-8" />
                )}
                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 h-full">
                  <div className="text-5xl font-extrabold text-orange-500/20 mb-4">{step.step}</div>
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-slate-400 mb-6">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-300">
                        <CheckIcon />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Social Proof */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold mb-4 uppercase tracking-wide">Success Stories</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Coaches Who Made the Leap
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Don&apos;t just take our word for it. Here&apos;s what coaches say after implementing our challenge funnel system.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Mitchell",
                role: "Mindset Coach",
                image: "SM",
                quote: "I went from $8K months grinding on sales calls to $47K months working half the hours. The challenge funnel completely transformed how I acquire clients.",
                result: "$8K → $47K/month"
              },
              {
                name: "Marcus Johnson",
                role: "Business Coach",
                image: "MJ",
                quote: "I was skeptical about 'done for you' services. But they delivered beyond expectations. 127 new clients from my first challenge launch.",
                result: "127 new clients"
              },
              {
                name: "Jennifer Park",
                role: "Health Coach",
                image: "JP",
                quote: "For the first time in 5 years, I took a 2-week vacation while my business ran itself. The automation is a game-changer.",
                result: "True time freedom"
              }
            ].map((testimonial, index) => (
              <div key={index} className="card-hover bg-white border border-gray-200 rounded-2xl p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-bold">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{testimonial.name}</div>
                    <div className="text-sm text-slate-500">{testimonial.role}</div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="text-sm text-slate-500">Result:</div>
                  <div className="font-bold text-orange-500">{testimonial.result}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-8 lg:p-12 border border-green-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <CheckIcon />
                </span>
                This Is For You If...
              </h3>
              <ul className="space-y-4">
                {[
                  "You're a coach or consultant doing $5K+/month and ready to scale",
                  "You're tired of trading hours for dollars on 1:1 calls",
                  "You have a proven offer that gets results for clients",
                  "You want predictable client acquisition without the guesswork",
                  "You're ready to invest in systems that work while you sleep"
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 text-slate-700">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 lg:p-12 border border-red-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <span className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </span>
                This Is NOT For You If...
              </h3>
              <ul className="space-y-4">
                {[
                  "You're just starting out with no proven offer yet",
                  "You're looking for overnight success without effort",
                  "You're not willing to invest in your business growth",
                  "You don't have time to review and approve assets",
                  "You're not ready to scale and handle more clients"
                ].map((item, index) => (
                  <li key={index} className="flex gap-3 text-slate-700">
                    <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-orange-500 font-semibold mb-4 uppercase tracking-wide">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
              Common Questions
            </h2>
          </div>

          <div className="divide-y divide-gray-200">
            <FAQItem
              question="How long until I see results?"
              answer="Most clients see their first challenge launch within 4-6 weeks of starting. From there, you can expect to see qualified leads booking calls within days of launch. Results vary, but our average client sees a positive ROI within the first 90 days."
            />
            <FAQItem
              question="What's the investment to work together?"
              answer="Our services start at $5,000 for a complete done-for-you challenge funnel setup. We also offer ongoing management and optimization packages. During your strategy call, we'll recommend the best option based on your goals and budget."
            />
            <FAQItem
              question="Do I need a big audience to make this work?"
              answer="No. While having an existing audience helps, our system includes paid traffic strategies specifically designed to attract cold audiences to your challenge. Many of our most successful clients started with small lists or no audience at all."
            />
            <FAQItem
              question="What if I don't have time to create challenge content?"
              answer="We handle most of the heavy lifting. Our team will interview you to extract your expertise and create the challenge framework. You'll only need to show up to deliver the live sessions (or we can help you create pre-recorded content)."
            />
            <FAQItem
              question="What makes challenge funnels different from webinars?"
              answer="Webinars are one-and-done events with declining effectiveness. Challenges create multi-day engagement, building deeper trust and demonstrating your coaching style over time. This results in 3-5x higher conversion rates and clients who are pre-sold before they ever speak to you."
            />
            <FAQItem
              question="What if it doesn't work for my niche?"
              answer="Challenge funnels work across virtually every coaching niche—business, health, relationships, mindset, and more. During your strategy call, we'll assess your specific situation. If we don't think we can get you results, we'll tell you upfront."
            />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="book-call" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          {/* Urgency Element */}
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            <span className="text-orange-300 text-sm font-medium">
              Only accepting 5 new clients this month
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Scale Without the Sacrifice?
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Book your free strategy call today. In 30 minutes, we&apos;ll map out exactly how a challenge funnel can transform your coaching business.
          </p>

          {/* What They'll Get */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 mb-8 max-w-xl mx-auto text-left">
            <div className="text-lg font-semibold mb-4 text-center">On this call, you&apos;ll discover:</div>
            <ul className="space-y-3">
              {[
                "The exact challenge structure that converts best for your niche",
                "How to price your offer for maximum enrollment",
                "The ad budget needed to hit your revenue goals",
                "A custom roadmap to launch your first (or next) challenge"
              ].map((item, index) => (
                <li key={index} className="flex gap-3 text-slate-300">
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="https://calendly.com" // Replace with your actual Calendly link
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button pulse-glow inline-flex items-center gap-2 text-white font-bold py-5 px-10 rounded-full text-xl"
          >
            Book Your Free Strategy Call
            <ArrowRightIcon />
          </a>

          <p className="mt-6 text-slate-400 text-sm">
            No pressure. No obligation. Just clarity on your next steps.
          </p>

          {/* Final Trust Elements */}
          <div className="mt-12 pt-8 border-t border-slate-700">
            <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span>127+ coaches served</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span>$2.3M+ generated for clients</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon />
                <span>30-day results guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-950 text-slate-400">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="font-bold text-xl text-white">
              <span className="gradient-text">ChallengeFunnel</span>Pro
            </div>
            <div className="text-sm">
              © {new Date().getFullYear()} ChallengeFunnelPro. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
