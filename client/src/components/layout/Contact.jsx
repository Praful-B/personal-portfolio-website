import { Send, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
      <div className="bg-[#111118] border border-white/5 rounded-2xl p-10 flex items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
            <Send size={20} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">
              Let's work together
            </h2>
            <p className="text-gray-400 text-sm">
              I'm always open to discussing new projects and opportunities. Feel
              free to reach out!
            </p>
          </div>
        </div>

        <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-lg font-medium transition-colors whitespace-nowrap text-sm">
          <Mail size={16} />
          Send Message
        </button>
      </div>
    </section>
  );
}
