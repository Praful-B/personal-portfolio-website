import { ArrowRight, FolderOpen } from "lucide-react";

const projects = [
  {
    title: "Fintrak",
    badge: "React",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    description:
      "Full-stack personal finance management app with expense tracking and data visualization.",
    tags: ["React", "Express", "MongoDB"],
  },
  {
    title: "Brain Tumor Detection",
    badge: "TensorFlow",
    badgeColor: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    description:
      "3-block CNN for multiclass brain tumor classification with a Flask web interface.",
    tags: ["Flask", "TensorFlow", "Python"],
  },
  {
    title: "d-sync",
    badge: "Node.js",
    badgeColor: "bg-green-500/10 text-green-400 border-green-500/20",
    description:
      "Delta-sync peer-to-peer file syncing application using the rsync algorithm.",
    tags: ["Node.js", "Express", "MongoDB"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
      {/* Heading row */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
            <FolderOpen size={16} />
          </div>
          <h2 className="text-2xl font-bold text-white">Projects</h2>
        </div>
        <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-violet-400 transition-colors">
          View all projects <ArrowRight size={14} />
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-[#111118] border border-white/5 rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all"
          >
            {/* Placeholder image */}
            <div className="h-44 bg-gradient-to-br from-violet-900/20 to-[#0d0d14] border-b border-white/5 flex items-center justify-center">
              <span className="text-white/10 text-7xl font-black select-none">
                {project.title[0]}
              </span>
            </div>

            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white">{project.title}</h3>
                <span
                  className={`text-xs px-2.5 py-1 rounded-md border ${project.badgeColor}`}
                >
                  {project.badge}
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex gap-2 pt-1 flex-wrap">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
