import { Code2 } from "lucide-react";

const skills = [
  {
    name: "React",
    color: "text-cyan-400   border-cyan-500/20   bg-cyan-500/5",
  },
  {
    name: "Node.js",
    color: "text-green-400  border-green-500/20  bg-green-500/5",
  },
  {
    name: "Express.js",
    color: "text-gray-300   border-gray-500/20   bg-gray-500/5",
  },
  {
    name: "MongoDB",
    color: "text-green-400  border-green-500/20  bg-green-500/5",
  },
  {
    name: "JavaScript",
    color: "text-yellow-400 border-yellow-500/20 bg-yellow-500/5",
  },
  {
    name: "TypeScript",
    color: "text-blue-400   border-blue-500/20   bg-blue-500/5",
  },
  {
    name: "Tailwind CSS",
    color: "text-cyan-400   border-cyan-500/20   bg-cyan-500/5",
  },
  {
    name: "Git",
    color: "text-orange-400 border-orange-500/20 bg-orange-500/5",
  },
  {
    name: "Docker",
    color: "text-blue-400   border-blue-500/20   bg-blue-500/5",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
          <Code2 size={16} />
        </div>
        <h2 className="text-2xl font-bold text-white">Skills</h2>
      </div>

      <div className="flex flex-wrap gap-3">
        {skills.map(({ name, color }) => (
          <span
            key={name}
            className={`px-4 py-2 rounded-lg border text-sm font-medium ${color}`}
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
