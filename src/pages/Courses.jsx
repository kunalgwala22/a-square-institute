import { useState } from "react";
import { Link } from "react-router-dom";
import { courses } from "../data/data";

const categories = ["ALL", "JEE", "NEET", "CLASS 11-12", "FOUNDATION", "CRASH COURSE"];

export default function Courses() {
  const [active, setActive] = useState("ALL");
  const filtered = active === "ALL" ? courses : courses.filter(c => c.category === active);

  return (
    <main className="pt-20 min-h-screen mesh-gradient-bg">
      <div className="max-w-container-max mx-auto px-gutter py-16">
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-5xl font-bold text-on-surface">Our Courses</h1>
            <p className="text-on-surface-variant text-lg mt-2 max-w-xl">
              Curated excellence for competitive mastery. Choose your path to academic success.
            </p>
          </div>
          {/* Filters */}
          <div className="flex flex-wrap gap-2 p-1.5 glass-card rounded-2xl w-fit">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  active === cat ? "active-filter" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-4">
            <div className="glass-card p-5 rounded-3xl">
              <h3 className="font-bold text-on-surface mb-4">Quick Enquiry</h3>
              <div className="space-y-3">
                <input type="text" placeholder="Your Name"
                  className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary" />
                <input type="tel" placeholder="Phone Number"
                  className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary" />
                <select className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary">
                  <option value="">Select Course</option>
                  {courses.map(c => <option key={c.id}>{c.title}</option>)}
                </select>
                <button className="w-full bg-primary-container text-on-primary-container py-2 rounded-xl font-bold text-sm">
                  Send Enquiry
                </button>
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl">
              <h3 className="font-bold text-on-surface mb-3">Batch Schedule</h3>
              <div className="space-y-2 text-sm text-on-surface-variant">
                {[["Morning", "6:00 AM - 9:00 AM"], ["Day", "10:00 AM - 1:00 PM"], ["Evening", "4:00 PM - 7:00 PM"]].map(([shift, time]) => (
                  <div key={shift} className="flex justify-between">
                    <span className="text-on-surface">{shift}</span>
                    <span>{time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-5 rounded-3xl bg-primary/5 border border-primary/20">
              <span className="material-symbols-outlined text-primary">workspace_premium</span>
              <h3 className="font-bold text-on-surface mt-2">Scholarship Test</h3>
              <p className="text-on-surface-variant text-xs mt-1">Get up to 100% scholarship. Test on 15 July 2025.</p>
              <Link to="/admissions">
                <button className="mt-3 w-full py-2 rounded-xl text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                  Register Now
                </button>
              </Link>
            </div>
          </aside>

          {/* Course Grid */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map(course => (
                <div key={course.id} className="glass-card p-6 rounded-3xl flex flex-col gap-4 group">
                  <div className="flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-xl bg-${course.color}/10 flex items-center justify-center border border-${course.color}/20`}>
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
                    <p className="text-on-surface-variant text-sm mt-2">{course.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {course.highlights.map(h => (
                      <span key={h} className="text-xs px-3 py-1 rounded-full bg-surface-container text-on-surface-variant">{h}</span>
                    ))}
                  </div>
                  <div className="flex gap-4 text-xs text-on-surface-variant pt-2 border-t border-white/5">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">schedule</span>{course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">groups</span>{course.batches}
                    </span>
                  </div>
                  <Link to="/contact">
                    <button className={`w-full py-2 rounded-xl text-sm font-bold bg-${course.color}/10 text-${course.color} hover:bg-${course.color}/20 transition-colors group-hover:shadow-lg`}>
                      Enquire Now →
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
