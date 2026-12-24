import CopyrightYear from "./copyright-year";

const projects = [
  {
    name: "Prezefren",
    desc: "Live presentation translator — speech to multilingual subtitles in real-time. Works online & offline.",
    tech: ["Swift", "macOS"],
    url: "https://github.com/Martin-Atrin/Prezefren",
  },
  {
    name: "FnKey",
    desc: "macOS menu bar app: hold Fn, speak, and paste transcribed text anywhere.",
    tech: ["macOS", "Speech-to-Text"],
    url: "https://github.com/Martin-Atrin/fnkey",
  },
  {
    name: "ClearAsset",
    desc: "AI-powered financial dataset normalizer for divorce court asset overviews.",
    tech: ["TypeScript", "AI"],
    url: "https://github.com/Martin-Atrin/ClearAsset",
  },
  {
    name: "Termichat",
    desc: "Self-hosted web SSH terminal with a chat-inspired UI.",
    tech: ["JavaScript", "SSH"],
    url: "https://github.com/Martin-Atrin/termichat",
  },
  {
    name: "PCM-MCP",
    desc: "Progressive Context Mapping — hierarchical context management for codebases via Model Context Protocol.",
    tech: ["MCP", "AI"],
    url: "https://github.com/Martin-Atrin/pcm-mcp",
  },
  {
    name: "Agency Dashboard",
    desc: "Website maintenance management system for agencies and their clients.",
    tech: ["TypeScript", "Web"],
    url: "https://github.com/Martin-Atrin/agency-dashboard",
  },
  {
    name: "dMoE LoRA Experts",
    desc: "Pipeline for training heavily biased LoRA experts for Dynamic Mixture-of-Experts architectures.",
    tech: ["AI/ML", "LoRA"],
    url: "https://github.com/Martin-Atrin/dmoe-lora-experts",
  },
  {
    name: "Ngaan",
    desc: "Incentivized tasklist dApp for the Line ecosystem.",
    tech: ["TypeScript", "Web3"],
    url: "https://github.com/Martin-Atrin/ngaan",
  },
];

const skills = [
  "TypeScript", "JavaScript", "Swift", "Python", "HTML/CSS",
  "Next.js", "React", "Node.js", "Tailwind CSS",
  "AI/ML", "LoRA", "MCP", "LLMs",
  "Product Management", "Agile/Scrum",
  "macOS Development", "Web3/dApps",
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-lg font-bold tracking-tight">Martin Atrin</span>
          <div className="hidden sm:flex gap-6 text-sm text-gray-400">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            🇹🇭 Based in Thailand · Remote
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Building real products<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              with AI as my co-pilot
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mb-8 leading-relaxed">
            PM & Product Owner turned AI-enabled coder. I take shelved ideas and ship them.
            Founder at <span className="text-white font-medium">Polygonface</span>.
          </p>
          <div className="flex gap-4">
            <a href="https://github.com/Martin-Atrin" target="_blank" rel="noopener"
              className="px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-gray-200 transition text-sm">
              GitHub →
            </a>
            <a href="#projects"
              className="px-6 py-3 border border-white/10 rounded-lg hover:border-white/30 transition text-sm">
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">About</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I&apos;m Martin — a product manager who got tired of watching great ideas sit on shelves.
                With AI as my development partner, I&apos;m turning those ideas into real, shipped products.
              </p>
              <p>
                My background in product ownership and agile delivery gives me a sharp eye for what matters:
                user problems, clean architecture, and actually shipping. AI lets me move at the speed my brain works.
              </p>
            </div>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Currently based in Thailand, working remotely through my company <span className="text-white">Polygonface</span>.
                I build across the stack — from macOS native apps to web platforms to ML pipelines.
              </p>
              <p>
                Follow my journey at <a href="https://martinatrin.com" className="text-emerald-400 hover:underline" target="_blank" rel="noopener">martinatrin.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-2">Projects</h2>
          <p className="text-gray-500 mb-10">Things I&apos;ve built — from idea to code.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {projects.map((p) => (
              <a key={p.name} href={p.url} target="_blank" rel="noopener"
                className="group block p-5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-white group-hover:text-emerald-400 transition">{p.name}</h3>
                  <span className="text-gray-600 text-xs mt-1">↗</span>
                </div>
                <p className="text-sm text-gray-500 mb-3 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-400">{t}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((s) => (
              <span key={s} className="px-4 py-2 rounded-lg bg-white/[0.03] border border-white/5 text-sm text-gray-300">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Interested in working together or just want to say hi? Reach out through GitHub or my blog.
          </p>
          <div className="flex justify-center gap-4">
            <a href="https://github.com/Martin-Atrin" target="_blank" rel="noopener"
              className="px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-gray-200 transition text-sm">
              GitHub
            </a>
            <a href="https://martinatrin.com" target="_blank" rel="noopener"
              className="px-6 py-3 border border-white/10 rounded-lg hover:border-white/30 transition text-sm">
              martinatrin.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/5 text-center text-sm text-gray-600">
        © <CopyrightYear /> Martin Atrin. Built with Next.js & Tailwind CSS.
      </footer>
    </main>
  );
}
