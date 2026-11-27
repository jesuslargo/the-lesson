import { BackLink } from '../components/BackLink'

export function AskProPage() {
  return (
    <div className="screen !pt-[calc(1rem+env(safe-area-inset-top,0px))]">
      <BackLink to="/plan" label="Plan" />
      <p className="kicker mt-4">Coming soon</p>
      <h1 className="t-title mt-2">Ask a Pro</h1>
      <p className="t-body mt-4">
        This is a look at a later part of The Lesson: a golfer sends a swing, and a real coach sends a video back. Like a private lesson, in a reply — not a live feed, and not a paid download today.
      </p>

      <ol className="mt-8 grid gap-4">
        {[
          { n: '1', t: 'You send a swing', d: 'A short video from the range or the course, plus what you think is going wrong.' },
          { n: '2', t: 'A pro watches it', d: 'A coach in the network — someone like the featured teachers in this demo — picks it up.' },
          { n: '3', t: 'You get a video back', d: 'A spoken breakdown, with one or two things to try next time you practice.' },
        ].map((step) => (
          <li key={step.n} className="card">
            <p className="kicker">Step {step.n}</p>
            <h2 className="t-heading mt-2">{step.t}</h2>
            <p className="t-body mt-2">{step.d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 border-t border-line pt-6">
        <p className="t-small">
          Payments, pro memberships, and video replies are not in this prototype. They’re on the later map, once the plan itself is something people keep using.
        </p>
      </div>
    </div>
  )
}
