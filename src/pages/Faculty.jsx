import { faculty } from "../data/data";

export default function Faculty() {
  return (
    <main className="pt-20">
      <div className="max-w-container-max mx-auto px-gutter py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-card border border-tertiary/20 text-tertiary mb-4">
            <span className="material-symbols-outlined text-sm">school</span>
            <span className="text-xs font-semibold uppercase tracking-widest">Our Team</span>
          </div>
          <h1 className="text-5xl font-bold">Expert Faculty</h1>
          <p className="text-on-surface-variant text-lg mt-3 max-w-2xl mx-auto">
            Learn from IIT/AIIMS alumni and experienced educators who have guided thousands of students to top ranks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {faculty.map(f => (
            <div key={f.id} className="glass-card rounded-3xl overflow-hidden group">
              <div className={`h-48 bg-gradient-to-br from-${f.color}/20 to-${f.color}/5 flex items-center justify-center relative`}>
                <div className={`w-24 h-24 rounded-full bg-${f.color}/20 flex items-center justify-center border-2 border-${f.color}/30`}>
                  <span className={`material-symbols-outlined text-${f.color} text-5xl`}>person</span>
                </div>
                <div className={`absolute top-3 right-3 text-xs px-2 py-1 rounded-full bg-${f.color}/10 text-${f.color} font-semibold`}>
                  {f.badge}
                </div>
              </div>
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-bold text-on-surface text-lg">{f.name}</h3>
                  <p className={`text-${f.color} font-semibold text-sm`}>{f.subject}</p>
                </div>
                <div className="space-y-1 text-xs text-on-surface-variant">
                  <div className="flex gap-2 items-center">
                    <span className="material-symbols-outlined text-xs">school</span>
                    <span>{f.qualification}</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className="material-symbols-outlined text-xs">history</span>
                    <span>{f.experience} Experience</span>
                  </div>
                </div>
                <p className="text-on-surface-variant text-xs">{f.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Why Our Faculty */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">Why Our Faculty is Different</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: "emoji_events", title: "IIT/AIIMS Alumni", desc: "Faculty who have personally cracked the exams they teach. They know what it takes." },
              { icon: "psychology", title: "Student-First Approach", desc: "Every doubt, every student matters. No question is too small or too silly." },
              { icon: "trending_up", title: "Proven Track Record", desc: "Hundreds of IIT, NIT, AIIMS selections guided by our expert educators." }
            ].map(({ icon, title, desc }) => (
              <div key={title} className="glass-card p-6 rounded-2xl space-y-3 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-primary">{icon}</span>
                </div>
                <h4 className="font-bold text-on-surface">{title}</h4>
                <p className="text-on-surface-variant text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
