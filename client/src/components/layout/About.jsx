import { ArrowRight, Briefcase, Code2, Star, Users } from "lucide-react";

const stats = [
  { icon: Briefcase, value: "1+", label: "Years Experience" },
  { icon: Code2, value: "5+", label: "Projects Completed" },
  { icon: Users, value: "5+", label: "Technologies" },
  { icon: Star, value: "100%", label: "Commitment" },
];

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-8">
      <div className="bg-[#111118] border border-white/5 rounded-2xl p-8 grid grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
              <Users size={16} />
            </div>
            <h2 className="text-xl font-bold text-white">About Me</h2>
          </div>
          <p className="text-gray-400 leading-relaxed text-sm">
            I'm a full stack developer (BTech CSE, 2nd year) building modern web
            applications. I love turning ideas into real products with clean
            code and intuitive design.
          </p>
          <button className="flex items-center gap-2 border border-white/10 rounded-lg px-4 py-2 text-sm text-white hover:border-violet-500 hover:text-violet-400 transition-all">
            Learn More <ArrowRight size={14} />
          </button>
        </div>

        {/* Right — stat grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="bg-[#0d0d14] border border-white/5 rounded-xl p-4 flex items-center gap-3"
            >
              <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
                <Icon size={16} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-xs text-gray-400">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
