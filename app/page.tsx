import Link from 'next/link';

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-64px)] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-medium text-sm mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Next-Gen Hiring Platform
          </div>

          <h1 className="text-6xl md:text-7xl font-display font-bold mb-8 tracking-tight leading-[1.1]">
            Recruitment <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 animate-gradient-x">
              Reimagined
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Streamline your hiring process with AI-driven insights, automated workflows, and a candidate experience that stands out.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link
              href="/browse-jobs"
              className="px-8 py-4 bg-slate-900 text-white rounded-full font-bold text-lg hover:bg-slate-800 transition-all hover:scale-105 shadow-xl shadow-slate-200"
            >
              Get Started
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all hover:scale-105 shadow-sm"
            >
              View Stats
            </Link>
          </div>
        </div>

        {/* Main Action Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {[
            {
              title: "Browse & Apply",
              desc: "Find your next career opportunity among thousands of open positions.",
              link: "/browse-jobs",
              action: "View Jobs",
              icon: (
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ),
              color: "from-blue-500 to-indigo-500"
            },
            {
              title: "Manage Jobs",
              desc: "Create new job postings and manage existing openings with ease.",
              link: "/manage-jobs",
              action: "Add Jobs",
              icon: (
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              ),
              color: "from-indigo-500 to-violet-500"
            },
            {
              title: "Employer Dashboard",
              desc: "Track applications, schedule interviews, and manage your hiring pipeline.",
              link: "/employer",
              action: "Dashboard",
              icon: (
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              ),
              color: "from-violet-500 to-purple-500"
            }
          ].map((card, idx) => (
            <Link
              key={idx}
              href={card.link}
              className="group relative bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.color} opacity-10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:opacity-20 transition-opacity`} />

              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                {card.icon}
              </div>

              <h2 className="text-2xl font-bold font-display mb-3 text-slate-900">
                {card.title}
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                {card.desc}
              </p>

              <div className="flex items-center text-indigo-600 font-bold group-hover:translate-x-2 transition-transform">
                {card.action}
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        {/* Application Lifecycle */}
        <div className="bg-white rounded-3xl p-10 shadow-xl border border-slate-100">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">Simple, Transparent Process</h2>
            <p className="text-slate-500">From application to offer, track every step of the journey</p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0" />

            <div className="grid md:grid-cols-5 gap-8 relative z-10">
              {[
                "Applied",
                "Screening",
                "Interview",
                "Offer",
                "Hired"
              ].map((step, i) => (
                <div key={step} className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-white border-4 border-indigo-50 text-indigo-600 font-bold flex items-center justify-center text-xl shadow-sm mb-4">
                    {i + 1}
                  </div>
                  <span className="font-bold text-slate-900">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
