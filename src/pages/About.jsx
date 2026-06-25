export default function About() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden py-20 hero-gradient">
        <div className="relative z-10 max-w-container-max mx-auto px-gutter text-center">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-card border border-primary/20 text-primary mb-6">
            <span className="material-symbols-outlined text-sm">info</span>
            <span className="text-xs font-semibold uppercase tracking-widest">About Us</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Excellence in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Education</span>
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            A Square Institute stands at the intersection of rigorous academic excellence and cutting-edge teaching methodology, fostering a new generation of achievers.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 max-w-container-max mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Who We Are</h2>
            <div className="space-y-4 text-on-surface-variant text-base leading-relaxed">
              <p>Founded over a decade ago, A Square Institute has established itself as Rajasthan's premier coaching institute for JEE, NEET, and academic excellence programs.</p>
              <p>Our approach combines rigorous academic training with personalized mentorship, ensuring every student reaches their full potential. With an 98%+ selection rate and hundreds of IIT/AIIMS qualifiers, our track record speaks for itself.</p>
              <p>We believe in holistic development — not just academic excellence but building confident, analytical thinkers ready for the challenges of tomorrow.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "history", label: "Years of Excellence", value: "10+" },
              { icon: "emoji_events", label: "IIT/NIT Selections", value: "500+" },
              { icon: "medical_services", label: "NEET Qualifiers", value: "300+" },
              { icon: "school", label: "Expert Faculty", value: "15+" },
              { icon: "people", label: "Students Enrolled", value: "1000+" },
              { icon: "star", label: "Student Rating", value: "4.9/5" }
            ].map(({ icon, label, value }) => (
              <div key={label} className="glass-card p-5 rounded-2xl text-center">
                <span className="material-symbols-outlined text-primary text-2xl">{icon}</span>
                <p className="text-2xl font-bold text-on-surface mt-2">{value}</p>
                <p className="text-xs text-on-surface-variant mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-surface-container-low/30">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-8 rounded-3xl flex flex-col gap-4 border-primary/20">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <span className="material-symbols-outlined text-primary">target</span>
              </div>
              <h3 className="text-2xl font-bold text-on-surface">Our Mission</h3>
              <p className="text-on-surface-variant leading-relaxed">
                To provide world-class coaching that empowers every student to achieve their dreams through disciplined study, expert guidance, and unwavering support. We are committed to making quality education accessible and results-driven.
              </p>
            </div>
            <div className="glass-card p-8 rounded-3xl flex flex-col gap-4 border-secondary/20">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
                <span className="material-symbols-outlined text-secondary">visibility</span>
              </div>
              <h3 className="text-2xl font-bold text-on-surface">Our Vision</h3>
              <p className="text-on-surface-variant leading-relaxed">
                To be India's most trusted and result-oriented coaching institute, where academic rigor meets innovation, producing not just rank holders but future leaders, doctors, engineers, and scientists who contribute to society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Director Message */}
      <section className="py-20 max-w-container-max mx-auto px-gutter">
        <div className="glass-card rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="h-64 lg:h-auto bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-primary text-5xl">person</span>
                </div>
                <p className="font-bold text-on-surface text-lg">Dr. A.K. Sharma</p>
                <p className="text-on-surface-variant text-sm">Founder & Director</p>
                <p className="text-on-surface-variant text-xs mt-1">IIT Delhi Alumni | 20+ Years in Education</p>
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center gap-4">
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-card border border-tertiary/20 text-tertiary w-fit">
                <span className="material-symbols-outlined text-sm">format_quote</span>
                <span className="text-xs font-semibold uppercase tracking-widest">Director's Message</span>
              </div>
              <h2 className="text-3xl font-bold">A Message from Our Director</h2>
              <p className="text-on-surface-variant leading-relaxed">
                "At A Square Institute, we don't just prepare students for exams — we prepare them for life. Every student who walks through our doors carries infinite potential. Our job is to unlock that potential through systematic learning, consistent practice, and the right mindset."
              </p>
              <p className="text-on-surface-variant leading-relaxed">
                "I have seen students who came to us with doubts about their ability, and left with confidence, capability, and top ranks. That transformation is what drives us every single day. Your success is our greatest achievement."
              </p>
              <p className="text-primary font-bold">— Dr. A.K. Sharma</p>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-20 bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto px-gutter">
          <h2 className="text-4xl font-bold mb-4 text-center">World-Class Infrastructure</h2>
          <p className="text-on-surface-variant text-center mb-12">State-of-the-art facilities designed for focused learning</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: "meeting_room", title: "Smart Classrooms", desc: "Digital boards, projectors, and modern AV equipment for immersive learning." },
              { icon: "science", title: "Science Labs", desc: "Fully equipped Physics, Chemistry & Biology labs for hands-on experimentation." },
              { icon: "local_library", title: "Study Library", desc: "Extensive collection of reference books, study materials and digital resources." },
              { icon: "computer", title: "Computer Lab", desc: "High-speed internet and modern computers for digital learning and online tests." },
              { icon: "sports_soccer", title: "Recreation Area", desc: "Dedicated space for students to relax and recharge between study sessions." },
              { icon: "videocam", title: "Recorded Lectures", desc: "All lectures recorded for revision — accessible 24/7 from any device." }
            ].map(({ icon, title, desc }) => (
              <div key={title} className="glass-card p-6 rounded-2xl space-y-3">
                <span className="material-symbols-outlined text-primary text-3xl">{icon}</span>
                <h4 className="font-bold text-on-surface">{title}</h4>
                <p className="text-on-surface-variant text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
