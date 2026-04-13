// src/data/siteData.js

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Faculty", href: "#faculty" },
  { label: "Placements", href: "#placements" },
  { label: "Gallery", href: "#gallery" },
  { label: "Admission", href: "#admission" },
];

export const stats = [
  { value: 5000, suffix: "+", label: "Students Enrolled" },
  { value: 98, suffix: "%", label: "Placement Rate" },
  { value: 120, suffix: "+", label: "Expert Faculty" },
  { value: 25, suffix: "+", label: "Years of Excellence" },
];

export const courses = [
  {
    icon: "💻",
    title: "B.Tech Computer Science",
    duration: "4 Years",
    seats: 120,
    fee: "₹85,000/yr",
    tags: ["AI & ML", "Web Dev", "Cloud"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: "⚡",
    title: "B.Tech Electrical Engineering",
    duration: "4 Years",
    seats: 90,
    fee: "₹80,000/yr",
    tags: ["Power Systems", "Robotics", "IoT"],
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: "🏗️",
    title: "B.Tech Civil Engineering",
    duration: "4 Years",
    seats: 90,
    fee: "₹78,000/yr",
    tags: ["Structural", "GIS", "Green Build"],
    color: "from-green-500 to-teal-500",
  },
  {
    icon: "🧬",
    title: "B.Sc Biotechnology",
    duration: "3 Years",
    seats: 60,
    fee: "₹65,000/yr",
    tags: ["Genetics", "Pharma", "Research"],
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: "📊",
    title: "MBA Business Administration",
    duration: "2 Years",
    seats: 80,
    fee: "₹1,10,000/yr",
    tags: ["Finance", "Marketing", "HR"],
    color: "from-red-500 to-rose-500",
  },
  {
    icon: "⚖️",
    title: "B.A. LL.B (Hons.)",
    duration: "5 Years",
    seats: 60,
    fee: "₹72,000/yr",
    tags: ["Corporate Law", "IPR", "Litigation"],
    color: "from-indigo-500 to-violet-500",
  },
];

export const faculty = [
  {
    name: "Dr. Rajan Mehta",
    title: "Dean of Engineering",
    dept: "Computer Science",
    exp: "22 years",
    image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=300&h=300&fit=crop&crop=face",
    education: "Ph.D. IIT Bombay",
  },
  {
    name: "Prof. Ananya Sharma",
    title: "Head of Department",
    dept: "MBA & Management",
    exp: "18 years",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
    education: "MBA, IIM Ahmedabad",
  },
  {
    name: "Dr. Suresh Pillai",
    title: "Professor",
    dept: "Biotechnology",
    exp: "15 years",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
    education: "Ph.D. AIIMS Delhi",
  },
  {
    name: "Dr. Priya Nair",
    title: "Associate Professor",
    dept: "Civil Engineering",
    exp: "12 years",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop&crop=face",
    education: "Ph.D. NIT Trichy",
  },
];

export const whyChooseUs = [
  {
    icon: "🏆",
    title: "NAAC 'A+' Accredited",
    desc: "Recognized for excellence in academics, infrastructure, and research by national accreditation bodies.",
  },
  {
    icon: "🤝",
    title: "Industry Partnerships",
    desc: "200+ MoUs with top companies including TCS, Infosys, Deloitte, and L&T for training and placements.",
  },
  {
    icon: "🔬",
    title: "World-Class Labs",
    desc: "State-of-the-art research facilities, well-equipped labs, and digital smart classrooms on every floor.",
  },
  {
    icon: "🌍",
    title: "Global Exposure",
    desc: "Exchange programs with 15+ international universities in the USA, UK, Germany, and Australia.",
  },
  {
    icon: "📚",
    title: "Holistic Development",
    desc: "Sports, arts, cultural fests, clubs, and NSS for all-round growth beyond academic curriculum.",
  },
  {
    icon: "💰",
    title: "Scholarship Programs",
    desc: "Merit and need-based scholarships covering up to 100% tuition for deserving students every year.",
  },
];

export const placementStats = [
  { company: "TCS", package: "₹7.5 LPA", logo: "🏢" },
  { company: "Infosys", package: "₹6.8 LPA", logo: "🏢" },
  { company: "Wipro", package: "₹6.5 LPA", logo: "🏢" },
  { company: "Deloitte", package: "₹12 LPA", logo: "🏢" },
  { company: "L&T", package: "₹8.2 LPA", logo: "🏢" },
  { company: "Amazon", package: "₹18 LPA", logo: "🏢" },
];

export const testimonials = [
  {
    name: "Rohit Kumar",
    batch: "B.Tech CSE 2023",
    placed: "Amazon – ₹18 LPA",
    text: "The faculty at Apex genuinely cared about our growth. The coding labs and mock interviews helped me crack Amazon. Best decision of my life.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    rating: 5,
  },
  {
    name: "Sneha Patel",
    batch: "MBA 2023",
    placed: "Deloitte – ₹12 LPA",
    text: "The MBA program gave me real industry exposure. Live projects with corporate partners made all the difference in my final placement.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    rating: 5,
  },
  {
    name: "Arjun Nair",
    batch: "B.Tech EE 2022",
    placed: "L&T – ₹8.2 LPA",
    text: "World-class labs and hands-on projects gave me a competitive edge. The placement cell was extremely supportive throughout the process.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    rating: 5,
  },
];

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&h=400&fit=crop",
    alt: "Campus Building",
    label: "Main Campus",
  },
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    alt: "Computer Lab",
    label: "Computer Lab",
  },
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
    alt: "Graduation Day",
    label: "Convocation",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
    alt: "Library",
    label: "Digital Library",
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    alt: "Sports",
    label: "Sports Complex",
  },
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    alt: "Auditorium",
    label: "Auditorium",
  },
];
