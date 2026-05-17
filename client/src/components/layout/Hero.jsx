import {
  ArrowRight,
  Mail,
  Phone,
  Code2,
  User,
  Zap,
  Puzzle,
} from "lucide-react";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const features = [
  {
    icon: Code2,
    title: "Clean Code",
    desc: "Writing maintainable, scalable and efficient code.",
  },
  {
    icon: User,
    title: "User Focused",
    desc: "Building intuitive interfaces that users love.",
  },
  {
    icon: Zap,
    title: "Performance",
    desc: "Optimized applications for speed and reliability.",
  },
  {
    icon: Puzzle,
    title: "Problem Solver",
    desc: "Solving complex problems with simple solutions.",
  },
];

const socials = [
  { icon: GithubIcon, label: "GitHub", href: "#" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: Phone, label: "Phone", href: "#" },
  { icon: Mail, label: "Email", href: "#" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-2 gap-16 items-center min-h-[calc(100vh-64px)]"
    >
      {/* Left column */}
      <div className="space-y-6">
        <span className="inline-flex items-center gap-2 border border-white/10 rounded-full px-4 py-1.5 text-sm text-gray-300">
          👋 Hi, I'm
        </span>

        <div>
          <h1 className="text-6xl font-bold text-violet-400 mb-2">
            Praful Balerao
          </h1>
          <h2 className="text-4xl font-bold text-white">
            Full Stack Developer
          </h2>
        </div>

        <p className="text-gray-400 leading-relaxed max-w-md text-sm">
          A driven Computer Science undergraduate passionate about building
          real-world applications. I believe opportunity is pursued, not waited
          upon — every project is a deliberate step toward proving my ability.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="#projects"
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-lg font-medium transition-colors text-sm"
          >
            View Projects <ArrowRight size={16} />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 border border-white/20 hover:border-white/40 text-white px-6 py-3 rounded-lg font-medium transition-colors text-sm"
          >
            Contact Me <Mail size={16} />
          </a>
        </div>

        <div className="flex items-center gap-3 pt-2">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-gray-400 hover:border-violet-500 hover:text-violet-400 transition-all"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      {/* Right column */}
      <div className="space-y-8">
        <h2 className="text-4xl font-bold text-white leading-tight">
          Turning ideas into <span className="text-violet-400">impactful</span>{" "}
          digital products.
        </h2>

        <div className="space-y-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-400">
                <Icon size={18} />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">{title}</h3>
                <p className="text-gray-400 text-sm mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
