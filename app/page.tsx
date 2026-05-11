export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Startup Finance Tool
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Know Exactly When{' '}
          <span className="text-[#58a6ff]">You Run Out of Money</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Track burn rate, model growth scenarios, and get runway predictions before your investors ask. Built for founders and CFOs who need financial clarity — not spreadsheet chaos.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-10 py-4 rounded-xl transition-colors duration-200 shadow-lg"
        >
          Start Your Free Trial — $39/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 14-day trial. Cancel anytime.</p>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left">
          {[
            { icon: '🔥', title: 'Burn Rate Tracking', desc: 'Log monthly expenses by category and watch your burn rate update in real time.' },
            { icon: '📈', title: 'Scenario Modeling', desc: 'Simulate conservative, base, and aggressive growth to see how each affects your runway.' },
            { icon: '⚠️', title: 'Runway Alerts', desc: 'Get notified when your runway drops below your custom threshold — before it is too late.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-2xl p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center shadow-xl">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <div className="text-5xl font-extrabold text-white mb-1">$39</div>
          <p className="text-[#8b949e] mb-6">per month · billed monthly</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited expense tracking',
              'Burn rate dashboard',
              'Scenario modeling (3 modes)',
              'Runway alerts & notifications',
              'CSV export',
              'Priority email support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[#c9d1d9] text-sm">
                <span className="text-[#3fb950] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-xl transition-colors duration-200 text-lg"
          >
            Get Started
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">14-day free trial included</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does the runway calculator work?',
              a: 'You enter your current cash balance and monthly expenses by category. The calculator computes your burn rate and divides your cash by that rate to give you a runway in months. Scenario modeling adjusts revenue growth assumptions to show best and worst cases.',
            },
            {
              q: 'Can I model different growth scenarios?',
              a: 'Yes. You can define conservative, base, and aggressive revenue growth rates. The dashboard shows how each scenario changes your runway so you can plan fundraising or cost cuts accordingly.',
            },
            {
              q: 'What happens after the free trial?',
              a: 'After 14 days you are charged $39/month. You can cancel at any time from your billing portal — no questions asked, no lock-in.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Runway Calculator. All rights reserved.
      </footer>
    </main>
  )
}
