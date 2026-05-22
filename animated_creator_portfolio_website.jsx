export default function CreatorPortfolioWebsite() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center min-h-screen px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-black to-blue-900/40 blur-3xl"></div>

        <div className="relative z-10 animate-pulse">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
            CREATOR PORTFOLIO
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto">
            Helping New Creators Grow On YouTube & Instagram With Powerful
            Content Strategy, Editing & Viral Ideas.
          </p>

          <div className="mt-10 flex gap-4 justify-center flex-wrap">
            <button className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:scale-110 transition duration-300 shadow-2xl">
              View My Work
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white hover:bg-white hover:text-black transition duration-300">
              Contact Me
            </button>
          </div>
        </div>

        {/* Floating Circles */}
        <div className="absolute top-20 left-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-bounce"></div>
        <div className="absolute bottom-20 right-10 w-52 h-52 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          MY SKILLS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'YouTube Growth',
              desc: 'SEO, Watch Time, Viral Titles & Audience Growth Strategies.',
            },
            {
              title: 'Content Creation',
              desc: 'Script Writing, Reel Ideas, Faceless Content & Hooks.',
            },
            {
              title: 'Editing & Design',
              desc: 'Thumbnail Design, Video Editing & Engagement Focused Visuals.',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl hover:scale-105 transition duration-500 shadow-2xl"
            >
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            BEST WORK
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="group rounded-3xl overflow-hidden bg-black border border-white/10 hover:scale-105 transition duration-500"
              >
                <div className="h-60 bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-3xl font-bold">
                  PROJECT {item}
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">
                    Viral Content Strategy
                  </h3>

                  <p className="text-gray-300 mb-5">
                    Helped creators improve engagement and grow audience reach.
                  </p>

                  <button className="px-5 py-3 rounded-xl bg-white text-black font-semibold hover:scale-105 transition duration-300">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ['100K+', 'Views Generated'],
            ['500+', 'Content Ideas'],
            ['50+', 'Creator Helped'],
            ['95%', 'Audience Retention'],
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:scale-105 transition duration-500"
            >
              <h3 className="text-4xl font-extrabold mb-3">{item[0]}</h3>
              <p className="text-gray-300">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20 blur-3xl"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold mb-6">LET'S WORK TOGETHER</h2>

          <p className="text-gray-300 text-lg mb-10">
            Ready to grow your content and build a strong creator brand?
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 rounded-2xl bg-white text-black font-bold hover:scale-110 transition duration-300">
              Instagram
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white hover:bg-white hover:text-black transition duration-300">
              YouTube
            </button>

            <button className="px-8 py-4 rounded-2xl border border-white hover:bg-white hover:text-black transition duration-300">
              Gmail
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
