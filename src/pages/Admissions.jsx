import { useState } from "react";
import { courses } from "../data/data";

export default function Admissions() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", email: "", class: "", course: "", city: "" });

  const steps = ["Personal Info", "Course Selection", "Confirm"];

  return (
    <main className="pt-20">
      <div className="max-w-container-max mx-auto px-gutter py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-card border border-primary/20 text-primary mb-4">
            <span className="material-symbols-outlined text-sm">how_to_reg</span>
            <span className="text-xs font-semibold uppercase tracking-widest">Admissions 2025-26</span>
          </div>
          <h1 className="text-5xl font-bold">Apply to A Square</h1>
          <p className="text-on-surface-variant text-lg mt-3">Begin your journey to academic excellence today</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Steps sidebar */}
          <div className="space-y-4">
            {steps.map((s, i) => (
              <div key={s} className={`flex gap-3 items-center p-4 rounded-2xl transition-all ${step === i + 1 ? "glass-card border border-primary/30" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${step > i + 1 ? "bg-primary text-on-primary-fixed" : step === i + 1 ? "bg-primary-container text-on-primary-container" : "bg-surface-container text-on-surface-variant"}`}>
                  {step > i + 1 ? "✓" : i + 1}
                </div>
                <span className={`font-medium text-sm ${step === i + 1 ? "text-on-surface" : "text-on-surface-variant"}`}>{s}</span>
              </div>
            ))}

            <div className="glass-card p-5 rounded-2xl bg-primary/5 border border-primary/20 mt-6">
              <span className="material-symbols-outlined text-primary">workspace_premium</span>
              <h4 className="font-bold text-on-surface mt-2">Scholarship Test</h4>
              <p className="text-on-surface-variant text-xs mt-1">Appear for our merit test and get up to 100% fee waiver!</p>
              <p className="text-primary font-semibold text-xs mt-2">Next Test: 15 July 2025</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 glass-card p-8 rounded-3xl">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Personal Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-on-surface-variant mb-1 block">Full Name *</label>
                    <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                      placeholder="Student's full name"
                      className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="text-xs text-on-surface-variant mb-1 block">Phone *</label>
                    <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                      placeholder="Parent/Student phone"
                      className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="text-xs text-on-surface-variant mb-1 block">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                      placeholder="your@email.com"
                      className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="text-xs text-on-surface-variant mb-1 block">Current Class *</label>
                    <select value={form.class} onChange={e => setForm({...form, class: e.target.value})}
                      className="w-full bg-surface-container text-on-surface border border-outline-variant/30 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary">
                      <option value="">Select class</option>
                      {["9", "10", "11", "12", "12 Passed"].map(c => <option key={c}>Class {c}</option>)}
                    </select>
                  </div>
                </div>
                <button onClick={() => setStep(2)} className="w-full bg-primary-container text-on-primary-container py-3 rounded-xl font-bold mt-4">
                  Next: Select Course →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Select Your Course</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {courses.map(course => (
                    <div key={course.id} onClick={() => setForm({...form, course: course.title})}
                      className={`p-4 rounded-2xl cursor-pointer border transition-all ${form.course === course.title ? "border-primary bg-primary/5" : "glass-card border-white/5 hover:border-primary/30"}`}>
                      <div className="flex gap-3 items-start">
                        <span className={`material-symbols-outlined text-${course.color}`}>{course.icon}</span>
                        <div>
                          <p className="font-semibold text-on-surface text-sm">{course.title}</p>
                          <p className="text-xs text-on-surface-variant">{course.duration} · {course.batches}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={() => setStep(1)} className="flex-1 glass-card py-3 rounded-xl font-bold text-sm">← Back</button>
                  <button onClick={() => setStep(3)} disabled={!form.course} className="flex-1 bg-primary-container text-on-primary-container py-3 rounded-xl font-bold disabled:opacity-50">
                    Review Application →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold">Review & Confirm</h2>
                <div className="glass-card p-5 rounded-2xl space-y-3">
                  {[["Name", form.name || "—"], ["Phone", form.phone || "—"], ["Email", form.email || "—"], ["Class", form.class || "—"], ["Course", form.course || "—"]].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">{k}</span>
                      <span className="font-medium text-on-surface">{v}</span>
                    </div>
                  ))}
                </div>
                <div className="glass-card p-4 rounded-xl bg-primary/5 border border-primary/20 text-sm text-on-surface-variant">
                  Our admission team will call you within 24 hours to confirm your registration and provide further details.
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="flex-1 glass-card py-3 rounded-xl font-bold text-sm">← Back</button>
                  <button onClick={() => setStep(4)} className="flex-1 bg-primary-container text-on-primary-container py-3 rounded-xl font-bold">
                    Submit Application ✓
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-primary text-4xl">check_circle</span>
                </div>
                <h3 className="text-2xl font-bold mt-4 text-on-surface">Application Submitted!</h3>
                <p className="text-on-surface-variant mt-2 max-w-sm mx-auto">Thank you {form.name || ""}! Our team will call you within 24 hours. Welcome to A Square family! 🎉</p>
                <button onClick={() => { setStep(1); setForm({ name:"",phone:"",email:"",class:"",course:"",city:"" }); }}
                  className="mt-6 text-primary text-sm underline">Submit another application</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
