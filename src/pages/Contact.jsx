import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", course: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-20">
      <div className="max-w-container-max mx-auto px-gutter py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-card border border-secondary/20 text-secondary mb-4">
            <span className="material-symbols-outlined text-sm">contact_support</span>
            <span className="text-xs font-semibold uppercase tracking-widest">Get in Touch</span>
          </div>
          <h1 className="text-5xl font-bold">Contact Us</h1>
          <p className="text-on-surface-variant text-lg mt-3 max-w-xl mx-auto">
            Have questions? We're here to help. Reach us via call, WhatsApp, or fill the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            {[
              { icon: "location_on", color: "primary", title: "Visit Us", lines: ["123, Education Hub, Near City Mall", "Jaipur, Rajasthan 302001"] },
              { icon: "phone", color: "secondary", title: "Call Us", lines: ["+91 99999 99999", "+91 88888 88888"] },
              { icon: "chat", color: "tertiary", title: "WhatsApp", lines: ["+91 99999 99999", "Mon-Sat: 9AM - 7PM"] },
              { icon: "email", color: "primary", title: "Email Us", lines: ["info@asquareinstitute.com", "admissions@asquareinstitute.com"] }
            ].map(({ icon, color, title, lines }) => (
              <div key={title} className="glass-card p-5 rounded-2xl flex gap-4 items-start">
                <div className={`w-11 h-11 rounded-xl bg-${color}/10 flex items-center justify-center shrink-0`}>
                  <span className={`material-symbols-outlined text-${color}`}>{icon}</span>
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-sm">{title}</h4>
                  {lines.map(l => <p key={l} className="text-on-surface-variant text-sm">{l}</p>)}
                </div>
              </div>
            ))}

            {/* Office Hours */}
            <div className="glass-card p-5 rounded-2xl">
              <h4 className="font-bold text-on-surface mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-base">schedule</span>
                Office Hours
              </h4>
              <div className="space-y-1 text-sm text-on-surface-variant">
                {[["Mon - Sat", "8:00 AM - 8:00 PM"], ["Sunday", "10:00 AM - 2:00 PM"]].map(([d, t]) => (
                  <div key={d} className="flex justify-between">
                    <span className="text-on-surface">{d}</span><span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glass-card p-8 rounded-3xl">
              <h2 className="text-2xl font-bold text-on-surface mb-6">Send us a Message</h2>
              {submitted ? (
                <div className="text-center py-10">
                  <span className="material-symbols-outlined text-primary text-5xl">check_circle</span>
                  <h3 className="text-xl font-bold mt-4 text-on-surface">Message Sent!</h3>
                  <p className="text-on-surface-variant mt-2">We'll contact you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-4 text-primary text-sm underline">Send another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-on-surface-variant mb-1 block">Full Name *</label>
                      <input required type="text" value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        placeholder="Enter your name"
                        className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                    </div>
                    <div>
                      <label className="text-xs text-on-surface-variant mb-1 block">Phone Number *</label>
                      <input required type="tel" value={form.phone}
                        onChange={e => setForm({...form, phone: e.target.value})}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-on-surface-variant mb-1 block">Email Address</label>
                    <input type="email" value={form.email}
                      onChange={e => setForm({...form, email: e.target.value})}
                      placeholder="your@email.com"
                      className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs text-on-surface-variant mb-1 block">Course Interested In</label>
                    <select value={form.course}
                      onChange={e => setForm({...form, course: e.target.value})}
                      className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors">
                      <option value="">Select a course</option>
                      {["JEE Main + Advanced", "NEET UG", "Class 11 PCM", "Class 11 PCB", "Class 12 PCM", "Class 12 PCB", "Foundation (9-10)", "Crash Course"].map(c => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-on-surface-variant mb-1 block">Message</label>
                    <textarea value={form.message}
                      onChange={e => setForm({...form, message: e.target.value})}
                      rows={4} placeholder="Tell us about yourself or any specific questions..."
                      className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none" />
                  </div>
                  <button type="submit"
                    className="w-full bg-primary-container text-on-primary-container py-3 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(0,102,255,0.4)] transition-all active:scale-98">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 glass-card rounded-3xl overflow-hidden h-64 flex items-center justify-center bg-surface-container-low">
          <div className="text-center">
            <span className="material-symbols-outlined text-primary text-4xl">location_on</span>
            <p className="text-on-surface font-bold mt-2">A Square Institute</p>
            <p className="text-on-surface-variant text-sm">123, Education Hub, Near City Mall, Jaipur</p>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer"
              className="inline-block mt-3 text-primary text-sm underline">Open in Google Maps →</a>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {[
              { q: "When do new batches start?", a: "New batches start in April-May and July-August. Crash courses are available throughout the year." },
              { q: "Is there a scholarship available?", a: "Yes! We conduct a Merit Scholarship Test. Students can get up to 100% fee waiver based on performance." },
              { q: "What is the batch size?", a: "We maintain small batch sizes of 30-40 students for personalized attention and better learning outcomes." },
              { q: "Are study materials provided?", a: "Yes, comprehensive study materials, practice papers, and recorded lectures are provided to all enrolled students." },
              { q: "Do you have hostel facilities?", a: "We can help with hostel referrals near our campus. Please contact us for more details." },
            ].map(({ q, a }) => (
              <details key={q} className="glass-card rounded-2xl overflow-hidden group">
                <summary className="px-5 py-4 cursor-pointer font-semibold text-on-surface flex justify-between items-center list-none">
                  {q}
                  <span className="material-symbols-outlined text-primary text-base group-open:rotate-180 transition-transform">expand_more</span>
                </summary>
                <p className="px-5 pb-4 text-on-surface-variant text-sm">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
