export const courses = [
  {
    id: 1, category: "JEE",
    title: "JEE Main + Advanced",
    badge: "MOST POPULAR",
    duration: "2 Years",
    batches: "Morning / Evening",
    icon: "architecture",
    color: "primary",
    description: "Comprehensive preparation for JEE Main & Advanced. Expert faculty, daily practice, full syllabus coverage with test series.",
    highlights: ["Daily Practice Papers", "Weekly Tests", "Doubt Sessions", "Study Material"]
  },
  {
    id: 2, category: "NEET",
    title: "NEET UG",
    badge: "HIGH DEMAND",
    duration: "2 Years",
    batches: "Morning / Afternoon",
    icon: "medical_services",
    color: "tertiary",
    description: "Complete NEET preparation with Biology, Physics & Chemistry by expert medical educators.",
    highlights: ["NCERT Focus", "Mock Tests", "Biology Special", "Previous Year Papers"]
  },
  {
    id: 3, category: "CLASS 11-12",
    title: "Class 11 (PCM)",
    badge: "NEW BATCH",
    duration: "1 Year",
    batches: "Morning / Evening",
    icon: "school",
    color: "secondary",
    description: "Foundation-level PCM for Class 11 students with board + competitive exam preparation.",
    highlights: ["Board Exam Focus", "JEE Foundation", "Regular Tests", "Parent Updates"]
  },
  {
    id: 4, category: "CLASS 11-12",
    title: "Class 12 (PCB)",
    badge: "",
    duration: "1 Year",
    batches: "Morning / Evening",
    icon: "science",
    color: "tertiary",
    description: "Class 12 PCB with board excellence + NEET foundation — dual benefit program.",
    highlights: ["Board + NEET", "Biology Expert", "Chemistry Lab", "Monthly PTM"]
  },
  {
    id: 5, category: "FOUNDATION",
    title: "Foundation (Class 9-10)",
    badge: "EARLY START",
    duration: "2 Years",
    batches: "Weekend / Daily",
    icon: "foundation",
    color: "primary",
    description: "Early foundation for future JEE/NEET aspirants. Build strong concepts from Class 9.",
    highlights: ["Concept Building", "Olympiad Prep", "IQ Development", "NTSE Coaching"]
  },
  {
    id: 6, category: "CRASH COURSE",
    title: "JEE Crash Course",
    badge: "LIMITED SEATS",
    duration: "3 Months",
    batches: "Intensive Daily",
    icon: "bolt",
    color: "tertiary",
    description: "Intensive crash course for JEE aspirants in final months. Revision + test series.",
    highlights: ["Quick Revision", "Daily Tests", "Exam Strategy", "Doubt Clearing"]
  }
];

export const faculty = [
  {
    id: 1, name: "Dr. Rajesh Sharma", subject: "Physics",
    qualification: "M.Sc, Ph.D (IIT Bombay)", experience: "15 Years",
    badge: "HOD Physics", color: "primary",
    description: "Ex-IIT faculty with 15 years of JEE coaching experience. 200+ selections in IIT."
  },
  {
    id: 2, name: "Mrs. Priya Agarwal", subject: "Chemistry",
    qualification: "M.Sc Chemistry (Gold Medalist)", experience: "12 Years",
    badge: "HOD Chemistry", color: "secondary",
    description: "Gold medalist in Chemistry. Specialized in Organic Chemistry for JEE & NEET."
  },
  {
    id: 3, name: "Mr. Amit Verma", subject: "Mathematics",
    qualification: "M.Sc Mathematics (IIT Delhi)", experience: "10 Years",
    badge: "HOD Maths", color: "tertiary",
    description: "IIT Delhi alumni. Known for making complex Math problems simple and intuitive."
  },
  {
    id: 4, name: "Dr. Sunita Rao", subject: "Biology",
    qualification: "MBBS, M.Sc Biology", experience: "8 Years",
    badge: "HOD Biology", color: "primary",
    description: "Medical doctor turned educator. Expert in NEET Biology with 95%+ success rate."
  }
];

export const results = [
  { name: "Aryan Gupta", rank: "AIR 245", exam: "JEE Advanced", year: "2024", college: "IIT Bombay", score: "298/360" },
  { name: "Priya Singh", rank: "AIR 89", exam: "NEET UG", year: "2024", college: "AIIMS Delhi", score: "710/720" },
  { name: "Rahul Sharma", rank: "AIR 512", exam: "JEE Advanced", year: "2024", college: "IIT Delhi", score: "276/360" },
  { name: "Ananya Patel", rank: "AIR 156", exam: "NEET UG", year: "2024", college: "AIIMS Jodhpur", score: "698/720" },
  { name: "Vikash Kumar", rank: "AIR 1024", exam: "JEE Main", year: "2024", college: "NIT Jaipur", score: "97.8%ile" },
  { name: "Meera Joshi", rank: "AIR 445", exam: "NEET UG", year: "2024", college: "SMS Medical College", score: "672/720" },
];

export const testimonials = [
  { name: "Ravi Kumar", role: "Student, IIT Bombay", text: "A Square Institute changed my life. The faculty's dedication and the study environment pushed me to crack JEE Advanced.", rating: 5, type: "student" },
  { name: "Mrs. Kavita Sharma", role: "Parent of Aryan", text: "Excellent institute! Regular parent-teacher meetings and transparent progress tracking gave us full confidence.", rating: 5, type: "parent" },
  { name: "Sneha Mehta", role: "NEET Qualifier 2024", text: "Biology classes were absolutely incredible. Dr. Sunita ma'am made every concept crystal clear.", rating: 5, type: "student" },
  { name: "Mr. Deepak Verma", role: "Parent of Priya", text: "The institute's discipline and care for students is unmatched. Highly recommend for NEET preparation.", rating: 5, type: "parent" },
];

export const announcements = [
  { id: 1, type: "Admission", title: "Admissions Open 2025-26", date: "June 2025", description: "New batch starting July 2025 for JEE, NEET, Class 11-12. Limited seats available.", urgent: true },
  { id: 2, type: "Scholarship", title: "Merit Scholarship Test", date: "15 July 2025", description: "Scholarship up to 100% for meritorious students. Register before 10 July.", urgent: true },
  { id: 3, type: "Result", title: "2024 Results Declared", date: "June 2024", description: "A Square students shine in JEE & NEET 2024. 95%+ students qualify.", urgent: false },
  { id: 4, type: "Event", title: "Science Exhibition 2025", date: "20 July 2025", description: "Annual science exhibition by our students. Parents are invited.", urgent: false },
];

export const stats = [
  { value: "98%", label: "Selection Rate", bar: 98, color: "primary" },
  { value: "1000+", label: "Students Enrolled", bar: 85, color: "secondary" },
  { value: "15+", label: "Expert Faculty", bar: 70, color: "tertiary" },
  { value: "4.9/5", label: "Student Rating", bar: 95, color: "primary" },
];
