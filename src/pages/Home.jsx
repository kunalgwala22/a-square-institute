import { Link } from "react-router-dom";
import { stats, courses, testimonials, announcements } from "../data/data";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center pt-20 hero-gradient overflow-hidden">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 py-20">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-card border border-primary/20 text-primary">
              <span className="material-symbols-outlined text-sm">bolt</span>
              <span className="text-xs font-semibold uppercase tracking-widest">Admissions Open 2025</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
              Crack <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">JEE & NEET</span>
              <br />with A Square Institute
            </h1>
            <p className="text-on-surface-variant text-lg max-w-xl mx-auto lg:mx-0">
              Rajasthan's premier coaching institute for Class 11-12, JEE, NEET & Foundation. Expert faculty. Proven results. Your success is our mission.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link to="/courses">
                <button className="w-full sm:w-auto bg-primary-container text-on-primary-container px-10 py-3 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all">
                  Explore Courses
                </button>
              </Link>
              <Link to="/results">
                <button className="w-full sm:w-auto glass-card px-10 py-3 rounded-xl font-bold flex items-center justify-center gap-1">
                  View Results <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              </Link>
            </div>
          </div>
          <div className="relative aspect-square max-w-sm mx-auto lg:max-w-none w-full flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full"></div>
            <div className="glass-card rounded-[48px] p-8 relative z-10 w-full max-w-sm mx-auto">
              <div className="space-y-4">
                {[{ icon: "check_circle", text: "100+ IIT/NIT Selections in 2024", c: "primary" },
                  { icon: "check_circle", text: "50+ AIIMS/NEET Top Rankers", c: "tertiary" },
                  { icon: "check_circle", text: "Expert Faculty with 10+ Years Experience", c: "secondary" },
                  { icon: "check_circle", text: "Personalized Doubt Clearing Sessions", c: "primary" }
                ].map(({ icon, text, c }) => (
                  <div key={text} className="flex items-center gap-3 text-on-surface">
                    <span className={`material-symbols-outlined text-${c}`}>{icon}</span>
                    <span className="text-sm">{text}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-on-surface-variant text-xs text-center">Next batch starts</p>
                <p className="text-primary font-bold text-center mt-1">July 1, 2025 🎉</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <section className="py-20 bg-surface-container-low/30">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ value, label, bar, color }) => (
              <div key={label} className="glass-card p-8 rounded-3xl space-y-4">
                <span className={`text-5xl font-bold text-${color}`}>{value}</span>
                <p className="text-on-surface-variant text-xs uppercase tracking-widest">{label}</p>
                <div className="h-1 w-full bg-outline-variant/20 rounded-full overflow-hidden">
                  <div className={`h-full bg-${color} transition-all duration-1000`} style={{ width: `${bar}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-20">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-card border border-secondary/20 text-secondary">
              <span className="material-symbols-outlined text-sm">info</span>
              <span className="text-xs font-semibold uppercase tracking-widest">About Us</span>
            </div>
            <h2 className="text-4xl font-bold">The A Square Philosophy</h2>
            <p className="text-on-surface-variant text-lg">
              We don't just teach — we build champions. Our curriculum is crafted by expert educators who have guided thousands of students to IIT, AIIMS, and NIT. Every student gets personalized attention, structured study plans, and constant motivation.
            </p>
            <ul className="space-y-3">
              {["Experienced IIT/AIIMS alumni faculty", "Daily doubt sessions & weekly tests", "Regular parent-teacher meetings", "Digital study material & recorded lectures"].map(item => (
                <li key={item} className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-primary text-base">check_circle</span>
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/about">
              <button className="bg-primary text-on-primary-fixed px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform">
                Know More
              </button>
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 blur-xl rounded-3xl"></div>
            <div className="glass-card rounded-3xl p-6 relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { num: "10+", label: "Years Experience", icon: "history" },
                  { num: "500+", label: "IIT/NIT Selections", icon: "emoji_events" },
                  { num: "300+", label: "NEET Qualifiers", icon: "medical_services" },
                  { num: "15+", label: "Expert Faculty", icon: "school" }
                ].map(({ num, label, icon }) => (
                  <div key={label} className="glass-card p-4 rounded-2xl text-center">
                    <span className="material-symbols-outlined text-primary text-2xl">{icon}</span>
                    <p className="text-2xl font-bold text-on-surface mt-2">{num}</p>
                    <p className="text-xs text-on-surface-variant mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-4xl font-bold">Our Courses</h2>
              <p className="text-on-surface-variant mt-2">Specialized programs designed for academic excellence</p>
            </div>
            <Link to="/courses">
              <button className="glass-card px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-1 hover:text-primary transition-colors">
                All Courses <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.slice(0, 6).map(course => (
              <div key={course.id} className="glass-card p-6 rounded-3xl flex flex-col gap-4 group">
                <div className="flex justify-between items-start">
                  <div className={`w-11 h-11 rounded-xl bg-${course.color}/10 flex items-center justify-center border border-${course.color}/20`}>
                    <span className={`material-symbols-outlined text-${course.color}`}>{course.icon}</span>
                  </div>
                  {course.badge && (
                    <span className={`text-xs px-2 py-1 rounded-full bg-${course.color}/10 text-${course.color} font-semibold`}>
                      {course.badge}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-on-surface text-lg">{course.title}</h3>
                  <p className="text-on-surface-variant text-sm mt-1">{course.description}</p>
                </div>
                <div className="flex gap-4 text-xs text-on-surface-variant mt-auto">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">schedule</span>{course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">groups</span>{course.batches}
                  </span>
                </div>
                <Link to="/contact">
                  <button className={`w-full py-2 rounded-xl text-sm font-bold bg-${course.color}/10 text-${course.color} hover:bg-${course.color}/20 transition-colors`}>
                    Enquire Now
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="py-20">
        <div className="max-w-container-max mx-auto px-gutter">
          <h2 className="text-4xl font-bold mb-12">Latest Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {announcements.map(ann => (
              <div key={ann.id} className="glass-card p-6 rounded-3xl flex gap-4 items-start">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${ann.urgent ? "bg-primary/10 text-primary" : "bg-surface-container text-on-surface-variant"}`}>
                  <span className="material-symbols-outlined text-base">
                    {ann.type === "Admission" ? "how_to_reg" : ann.type === "Scholarship" ? "workspace_premium" : ann.type === "Result" ? "emoji_events" : "event"}
                  </span>
                </div>
                <div>
                  <div className="flex gap-2 items-center flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${ann.urgent ? "bg-primary/10 text-primary" : "bg-surface-container text-on-surface-variant"}`}>{ann.type}</span>
                    <span className="text-xs text-on-surface-variant">{ann.date}</span>
                  </div>
                  <h4 className="font-bold text-on-surface mt-1">{ann.title}</h4>
                  <p className="text-on-surface-variant text-sm mt-1">{ann.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-gutter">
          <h2 className="text-4xl font-bold mb-4">What Our Students Say</h2>
          <p className="text-on-surface-variant mb-12">Real stories from real achievers</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card p-6 rounded-3xl space-y-4">
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-on-surface-variant italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-on-surface">{t.name}</p>
                    <p className="text-xs text-on-surface-variant">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="glass-card rounded-[40px] p-12 text-center hero-gradient border border-primary/20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-on-surface-variant text-lg max-w-xl mx-auto mb-8">
              Join thousands of successful students. Admissions open for 2025-26 batch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admissions">
                <button className="bg-primary-container text-on-primary-container px-10 py-3 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all">
                  Apply Now
                </button>
              </Link>
              <a href="tel:+919999999999">
                <button className="glass-card px-10 py-3 rounded-xl font-bold flex items-center gap-2 justify-center hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-base">call</span>
                  Call Now
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
