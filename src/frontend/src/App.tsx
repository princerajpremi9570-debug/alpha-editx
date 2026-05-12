export default function App() {
  const features = [
    {
      name: "Photo Editor",
      description: "Advanced adjustments, filters & color grading.",
      icon: "📷",
      gradient: "from-pink-500 to-purple-500",
    },
    {
      name: "Video Editor",
      description: "Pro timeline, transitions & effects.",
      icon: "🎬",
      gradient: "from-purple-500 to-blue-500",
    },
    {
      name: "Reels Maker",
      description: "Short-form video magic for every platform.",
      icon: "🎞️",
      gradient: "from-blue-400 to-cyan-400",
    },
    {
      name: "AI Background Remover",
      description: "One-click AI background removal.",
      icon: "🤖",
      gradient: "from-pink-400 to-blue-400",
    },
    {
      name: "Thumbnail Maker",
      description: "Eye-catching thumbnails that drive clicks.",
      icon: "🖼️",
      gradient: "from-purple-400 to-pink-500",
    },
    {
      name: "Status Video Editor",
      description: "Create stunning stories & status videos.",
      icon: "✨",
      gradient: "from-blue-500 to-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('/assets/generated/hero-creator-studio.dim_1200x600.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-20 pb-12 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm text-white/80 mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-blue-400 animate-pulse" />
            All-in-One Creator Studio
          </div>
          <h1 className="text-6xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-pink-500 via-blue-400 to-purple-500 text-transparent bg-clip-text mb-4">
            Alpha EditX
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-8 max-w-xl mx-auto">
            Welcome to all-in-one editing — photo, video, reels &amp; AI.
          </p>
          <button
            type="button"
            data-ocid="hero.start_editing_button"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 font-bold text-lg text-white shadow-lg shadow-pink-500/30 hover:opacity-90 hover:scale-105 transition-smooth"
          >
            Create Like a Pro 🚀
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <div
              key={feature.name}
              data-ocid={`feature.item.${index + 1}`}
              className="group relative bg-zinc-900 rounded-3xl p-6 border border-zinc-800 hover:border-zinc-700 hover:scale-[1.03] transition-smooth cursor-pointer overflow-hidden"
            >
              {/* Card glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-smooth bg-gradient-to-br from-pink-500/5 to-blue-500/5 rounded-3xl" />
              <div
                className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-4 flex items-center justify-center text-2xl shadow-lg`}
              >
                {feature.icon}
              </div>
              <h2 className="relative text-xl font-semibold text-white mb-2">
                {feature.name}
              </h2>
              <p className="relative text-sm text-white/50 mb-5 leading-relaxed">
                {feature.description}
              </p>
              <button
                type="button"
                data-ocid={`feature.open_button.${index + 1}`}
                className="relative bg-white text-black px-5 py-2 rounded-xl text-sm font-semibold hover:bg-white/90 transition-smooth"
              >
                Open
              </button>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div
          data-ocid="cta.banner"
          className="mt-10 bg-gradient-to-r from-pink-500/15 to-blue-500/15 rounded-3xl p-10 border border-zinc-800 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Create Like a Pro 🚀
          </h2>
          <p className="text-white/60 text-lg mb-7 max-w-md mx-auto">
            Edit photos, videos, reels, and thumbnails in one powerful app.
          </p>
          <button
            type="button"
            data-ocid="cta.start_editing_button"
            className="px-9 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-blue-500 font-bold text-lg text-white shadow-lg shadow-pink-500/20 hover:opacity-90 hover:scale-105 transition-smooth"
          >
            Start Editing
          </button>
        </div>

        {/* Footer */}
        <footer className="mt-10 text-center text-white/30 text-sm">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/60 transition-colors underline underline-offset-2"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
