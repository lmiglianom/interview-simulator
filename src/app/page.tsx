import Link from 'next/link';

const FEATURES = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Tailored Questions',
    description:
      'Behavioral, case, and situational questions calibrated to VC and healthcare startup recruiting — with difficulty levels from warm-up to partner-round.',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: 'AI Feedback',
    description:
      'Detailed analysis of your answers: strengths, gaps, and STAR framework evaluation — with coaching tailored to your healthtech and MBA background.',
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Role-Specific Prep',
    description:
      'Paste any job description and get questions custom-generated for that exact role — from seed-stage healthtech to late-stage VC.',
  },
];

const QUESTION_TYPES = [
  {
    label: 'Behavioral',
    tag: 'STAR Method',
    color: 'indigo',
    example: '"Tell me about a time you had to lead a cross-functional team through a major product pivot without formal authority."',
  },
  {
    label: 'Case',
    tag: 'Open-Ended',
    color: 'violet',
    example: '"How would you size the market opportunity for a remote patient monitoring platform targeting Brazil\'s SUS?"',
  },
  {
    label: 'Situational',
    tag: 'Judgment',
    color: 'sky',
    example: '"A portfolio company\'s CEO is resistant to the board\'s recommendation to expand to the US. How do you handle it?"',
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Nav */}
      <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
              <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-slate-800">Interview Sim</span>
          </div>
          <Link
            href="/setup"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
          >
            Start Practicing
          </Link>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 text-center">
          <div className="mb-4 inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1">
            <span className="text-xs font-medium text-indigo-700">Personalized for MBA Recruiting</span>
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Ace Your{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              VC & Healthcare
            </span>{' '}
            Startup Interviews
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
            AI-powered practice tailored to your healthtech background and MBA recruiting journey. Get real questions, structured feedback, and coaching calibrated to VC and startup expectations.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/setup"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              Start Practicing
            </Link>
            <Link
              href="/setup"
              className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
            >
              Paste a Job Description
            </Link>
          </div>
        </section>

        {/* Question type examples */}
        <section className="border-y border-slate-100 bg-white py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="mb-10 text-center text-xl font-semibold text-slate-800">
              Three question formats, one simulator
            </h2>
            <div className="grid gap-5 sm:grid-cols-3">
              {QUESTION_TYPES.map((qt) => (
                <div key={qt.label} className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <span className={`rounded-full bg-${qt.color}-100 px-2.5 py-0.5 text-xs font-semibold text-${qt.color}-700`}>
                      {qt.label}
                    </span>
                    <span className="text-xs text-slate-400">{qt.tag}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 italic">{qt.example}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="mb-10 text-center text-xl font-semibold text-slate-800">
              Built for your recruiting journey
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {FEATURES.map((f) => (
                <div key={f.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                    {f.icon}
                  </div>
                  <h3 className="mb-2 text-sm font-semibold text-slate-800">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-indigo-600 py-16">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <h2 className="text-2xl font-bold text-white">Ready to practice?</h2>
            <p className="mt-2 text-indigo-200">
              Choose your question type and start building confidence today.
            </p>
            <Link
              href="/setup"
              className="mt-6 inline-flex items-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-700 shadow-sm transition-colors hover:bg-indigo-50"
            >
              Start Practicing
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-white py-6">
        <div className="mx-auto max-w-5xl px-6 text-center text-xs text-slate-400">
          Powered by Claude AI · Built for MBA Interview Prep
        </div>
      </footer>
    </div>
  );
}
