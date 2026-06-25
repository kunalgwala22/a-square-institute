import { results, stats } from "../data/data";

export default function Results() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="py-20 hero-gradient text-center">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-card border border-primary/20 text-primary mb-6">
            <span className="material-symbols-outlined text-sm">emoji_events</span>
            <span className="text-xs font-semibold uppercase tracking-widest">Our Achievements</span>
          </div>
          <h1 className="text-5xl font-bold mb-4">Results & Achievements</h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            Every rank is a story of determination, hard work, and the right guidance. Proud of every A Square student!
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ value, label, bar, color }) => (
              <div key={label} className="glass-card p-6 rounded-3xl text-center space-y-2">
                <span className={`text-4xl font-bold text-${color}`}>{value}</span>
                <p className="text-on-surface-variant text-xs uppercase tracking-widest">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Performers */}
      <section className="py-20">
        <div className="max-w-container-max mx-auto px-gutter">
          <h2 className="text-4xl font-bold mb-3">Top Performers 2024</h2>
          <p className="text-on-surface-variant mb-10">Our pride — students who achieved extraordinary ranks</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.map((r, i) => (
              <div key={i} className={`glass-card p-6 rounded-3xl space-y-4 border ${i < 2 ? "border-primary/30" : "border-white/5"}`}>
                <div className="flex justify-between items-start">
                  <div className={`w-10 h-10 rounded-full ${i === 0 ? "bg-yellow-500/20 text-yellow-400" : i === 1 ? "bg-gray-400/20 text-gray-300" : "bg-primary/10 text-primary"} flex items-center justify-center font-bold`}>
                    {i < 3 ? ["🥇","🥈","🥉"][i] : `#${i+1}`}
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${r.exam.includes("JEE") ? "bg-primary/10 text-primary" : "bg-tertiary/10 text-tertiary"}`}>
                    {r.exam}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-on-surface text-lg">{r.name}</h3>
                  <p className="text-on-surface-variant text-sm">{r.college}</p>
                </div>
                <div className="flex gap-4 text-sm">
                  <div>
                    <p className="text-on-surface-variant text-xs">Rank</p>
                    <p className="font-bold text-primary">{r.rank}</p>
                  </div>
                  <div>
                    <p className="text-on-surface-variant text-xs">Score</p>
                    <p className="font-bold text-on-surface">{r.score}</p>
                  </div>
                  <div>
                    <p className="text-on-surface-variant text-xs">Year</p>
                    <p className="font-bold text-on-surface">{r.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Year-wise summary */}
      <section className="py-20 bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-gutter">
          <h2 className="text-4xl font-bold mb-10">Year-wise Success Summary</h2>
          <div className="space-y-4">
            {[
              { year: "2024", jee: "45 IIT selections, 120+ NIT", neet: "30 AIIMS/JIPMER, 80+ NEET qualifiers", total: "275+" },
              { year: "2023", jee: "38 IIT selections, 95+ NIT", neet: "22 AIIMS, 65+ NEET qualifiers", total: "220+" },
              { year: "2022", jee: "30 IIT selections, 80+ NIT", neet: "18 AIIMS, 55+ NEET qualifiers", total: "183+" },
            ].map(({ year, jee, neet, total }) => (
              <div key={year} className="glass-card p-6 rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
                <div>
                  <p className="text-3xl font-bold text-primary">{year}</p>
                  <p className="text-xs text-on-surface-variant">Batch Year</p>
                </div>
                <div>
                  <p className="font-semibold text-sm text-on-surface">{jee}</p>
                  <p className="text-xs text-on-surface-variant">JEE Results</p>
                </div>
                <div>
                  <p className="font-semibold text-sm text-on-surface">{neet}</p>
                  <p className="text-xs text-on-surface-variant">NEET Results</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-secondary">{total}</p>
                  <p className="text-xs text-on-surface-variant">Total Selections</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
