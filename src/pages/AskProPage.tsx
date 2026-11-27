import { Link } from 'react-router-dom'

export function AskProPage() {
  return (
    <div className="bg-paper min-h-dvh px-5 pt-8 pb-6 safe-top">
      <Link to="/plan" className="text-[16px] text-ink-soft min-h-12 inline-flex items-center">
        Plan
      </Link>
      <p className="mt-3 text-[12px] uppercase tracking-[0.14em] text-gold-deep">Coming soon</p>
      <h1 className="font-serif text-[36px] leading-tight text-ink mt-2">Ask a Pro</h1>
      <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
        This is a look at a later part of The Lesson: a golfer sends a swing, and a real coach sends a video back. Like a private lesson, in a reply — not a live feed, and not a paid download today.
      </p>

      <ol className="mt-8 grid gap-4">
        {[
          { n: '1', t: 'You send a swing', d: 'A short video from the range or the course, plus what you think is going wrong.' },
          { n: '2', t: 'A pro watches it', d: 'A coach in the network — someone like the featured teachers in this demo — picks it up.' },
          { n: '3', t: 'You get a video back', d: 'A spoken breakdown, with one or two things to try next time you practice.' },
        ].map((step) => (
          <li key={step.n} className="rounded-2xl border border-paper-3 bg-cream p-4">
            <p className="text-[13px] uppercase tracking-[0.14em] text-ink-soft">Step {step.n}</p>
            <h2 className="font-serif text-[24px] text-ink mt-1">{step.t}</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{step.d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-2xl bg-paper-2 p-5">
        <p className="text-[16px] leading-relaxed text-ink-soft">
          Payments, pro memberships, and video replies are not in this prototype. They’re on the later map, once the plan itself is something people keep using.
        </p>
      </div>
    </div>
  )
}
