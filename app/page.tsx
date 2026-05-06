export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Amazon Compliance
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
          Stop Listing Violations<br />Before They Suspend You
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Scan your Amazon product listings for policy violations, trademark conflicts, and restricted keywords — before Amazon does.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Protecting Listings — $17/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-2xl mb-2">🔍</div>
            <h3 className="font-semibold text-white mb-1">Policy Violation Scan</h3>
            <p className="text-sm text-[#8b949e]">Detects restricted phrases, prohibited claims, and content that violates Amazon's listing policies.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-2xl mb-2">™️</div>
            <h3 className="font-semibold text-white mb-1">Trademark Check</h3>
            <p className="text-sm text-[#8b949e]">Flags potential trademark conflicts in titles and descriptions before they trigger IP complaints.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-2xl mb-2">✅</div>
            <h3 className="font-semibold text-white mb-1">Compliance Report</h3>
            <p className="text-sm text-[#8b949e]">Get a clear, actionable report with fix recommendations for every issue found.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-16" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$17</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited listing scans</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Policy violation detection</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Trademark conflict alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Restricted keyword database</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Actionable fix recommendations</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Email compliance reports</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started Now
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Secure checkout via Lemon Squeezy</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 py-12 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-5">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the compliance checker work?</h3>
            <p className="text-sm text-[#8b949e]">Paste your listing title, bullet points, and description. Our engine scans against Amazon's current policy rules, a restricted keyword database, and trademark records, then returns a detailed compliance report.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Will this guarantee my listing won't be suspended?</h3>
            <p className="text-sm text-[#8b949e]">No tool can guarantee that, but catching violations before you publish dramatically reduces your risk. We keep our policy database updated as Amazon's rules change.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Amazon Listing Compliance Checker. Not affiliated with Amazon.com, Inc.
      </footer>
    </main>
  )
}
