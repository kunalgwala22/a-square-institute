import { useState } from "react";

const galleryItems = [
  { id: 1, type: "photo", category: "Campus", title: "Main Building", icon: "domain" },
  { id: 2, type: "photo", category: "Classroom", title: "Smart Classroom", icon: "meeting_room" },
  { id: 3, type: "photo", category: "Lab", title: "Physics Lab", icon: "science" },
  { id: 4, type: "photo", category: "Events", title: "Annual Function 2024", icon: "event" },
  { id: 5, type: "photo", category: "Events", title: "Result Celebration", icon: "celebration" },
  { id: 6, type: "photo", category: "Campus", title: "Library", icon: "local_library" },
  { id: 7, type: "video", category: "Events", title: "Orientation Day 2025", icon: "play_circle" },
  { id: 8, type: "video", category: "Events", title: "Prize Distribution", icon: "play_circle" },
  { id: 9, type: "photo", category: "Lab", title: "Chemistry Lab", icon: "biotech" },
];

const categories = ["ALL", "Campus", "Classroom", "Lab", "Events"];
const colors = ["primary", "secondary", "tertiary"];

export default function Gallery() {
  const [active, setActive] = useState("ALL");
  const [tab, setTab] = useState("All");

  const filtered = galleryItems.filter(item => {
    const catMatch = active === "ALL" || item.category === active;
    const typeMatch = tab === "All" || (tab === "Photos" && item.type === "photo") || (tab === "Videos" && item.type === "video");
    return catMatch && typeMatch;
  });

  return (
    <main className="pt-20">
      <div className="max-w-container-max mx-auto px-gutter py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-card border border-secondary/20 text-secondary mb-4">
            <span className="material-symbols-outlined text-sm">photo_library</span>
            <span className="text-xs font-semibold uppercase tracking-widest">Gallery</span>
          </div>
          <h1 className="text-5xl font-bold">Campus Life & Events</h1>
          <p className="text-on-surface-variant text-lg mt-3 max-w-2xl mx-auto">
            A glimpse into the vibrant academic life at A Square Institute
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {["All", "Photos", "Videos"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${tab === t ? "bg-primary-container text-on-primary-container" : "glass-card text-on-surface-variant hover:text-on-surface"}`}>
              {t === "Videos" && <span className="material-symbols-outlined text-sm mr-1">play_circle</span>}
              {t}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${active === cat ? "active-filter" : "glass-card text-on-surface-variant hover:text-on-surface"}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item, i) => {
            const color = colors[i % colors.length];
            return (
              <div key={item.id} className={`glass-card rounded-3xl overflow-hidden group cursor-pointer aspect-video relative ${item.type === "video" ? "border border-tertiary/20" : ""}`}>
                <div className={`absolute inset-0 bg-gradient-to-br from-${color}/20 to-${color}/5 flex flex-col items-center justify-center gap-3`}>
                  <div className={`w-16 h-16 rounded-2xl bg-${color}/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <span className={`material-symbols-outlined text-${color} text-3xl`}>{item.icon}</span>
                  </div>
                  {item.type === "video" && (
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-white text-2xl">play_arrow</span>
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/90 to-transparent">
                  <span className={`text-xs px-2 py-0.5 rounded-full bg-${color}/10 text-${color} font-semibold`}>{item.category}</span>
                  <p className="font-bold text-on-surface text-sm mt-1">{item.title}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Events Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold mb-8">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Science Exhibition 2025", date: "20 July 2025", icon: "science", color: "primary" },
              { title: "Annual Sports Day", date: "15 Aug 2025", icon: "sports_soccer", color: "secondary" },
              { title: "Career Counselling Session", date: "5 Aug 2025", icon: "psychology", color: "tertiary" }
            ].map(({ title, date, icon, color }) => (
              <div key={title} className="glass-card p-5 rounded-2xl flex gap-4 items-center">
                <div className={`w-12 h-12 rounded-xl bg-${color}/10 flex items-center justify-center shrink-0`}>
                  <span className={`material-symbols-outlined text-${color}`}>{icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-sm">{title}</h4>
                  <p className="text-on-surface-variant text-xs mt-0.5">{date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
