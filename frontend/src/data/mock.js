// Mock data for Rohith Gantedi's Portfolio

export const personalInfo = {
  name: "Rohith Gantedi",
  title: "UI/UX Designer, Web & App Developer",
  tagline: "Full Stack Developer",
  email: "rohith.gantedii@gmail.com",
  phone: "+91 9959438128",
  location: "Hyderabad, Telangana, India",
  birthday: "6 Nov 1999",
  age: 25,
  degree: "B.Tech (CSE)",
  bio: "Results-driven Front-end Engineer proficient in web libraries, frameworks, optimization, JavaScript, Typescript, HTML, CSS, Ionic with Angular Framework. Passionate about creating intuitive and visually appealing web interfaces that enhance user experience. Strong problem-solving skills and a collaborative team player. Seeking opportunities to leverage technical expertise and contribute to innovative projects. Committed to delivering high-quality code and exceeding project expectations.",
  resumeUrl: "#",
  social: {
    github: "https://github.com/rohithgantedi",
    linkedin: "https://linkedin.com/in/rohithgantedi",
    twitter: "#"
  }
};

export const stats = [
  { label: "UI/UX Designs", value: 10 },
  { label: "Applications Developed", value: 6 },
  { label: "Work Experience (Months)", value: 52 },
  { label: "Awards", value: 2 }
];

export const skills = [
  { name: "HTML", level: 100, category: "frontend" },
  { name: "CSS", level: 80, category: "frontend" },
  { name: "JavaScript", level: 75, category: "frontend" },
  { name: "TypeScript", level: 80, category: "frontend" },
  { name: "Ionic Angular", level: 80, category: "frontend" },
  { name: "React", level: 75, category: "frontend" },
  { name: "NestJS", level: 60, category: "backend" },
  { name: "Firebase", level: 80, category: "backend" },
  { name: "PHP", level: 80, category: "backend" },
  { name: "Git", level: 80, category: "tools" },
  { name: "Adobe XD & Figma", level: 80, category: "design" },
  { name: "Photoshop & Illustrator", level: 55, category: "design" },
  { name: "SignalR/WebSockets", level: 80, category: "backend" }
];

export const interests = [
  { name: "Reading Books", icon: "BookOpen" },
  { name: "Learning Things", icon: "Lightbulb" },
  { name: "Coding", icon: "Code" },
  { name: "Creating Designs", icon: "Palette" }
];

export const experience = [
  {
    id: 1,
    title: "Tech Lead / Software Engineer II",
    company: "RMES India Pvt Ltd",
    location: "Hyderabad",
    period: "July 2024 - Present",
    description: "RM-EYE - a real-time monitoring application for transformers, cables, motors, and other assets, integrating IoT sensors and MQTT-based data communication over TCP/IP.",
    responsibilities: [
      "Led the development of RM-EYE, a real-time monitoring application for transformers, cables, motors, and other assets, integrating IoT sensors and MQTT-based data communication over TCP/IP.",
      "Enabled real-time UI updates using SignalR/WebSockets for live dashboards.",
      "Designed a module-based architecture, replacing customer-specific codebases with configurable, reusable modules.",
      "Led UI architecture decisions and code reviews, ensuring clean, maintainable, and scalable front-end standards across the application.",
      "Optimized performance using database indexing and Angular ChangeDetection, achieving < 1s page load time.",
      "As a Tech/Team lead, I managed a team of 5 developers and ensured timely delivery of the project."
    ]
  },
  {
    id: 2,
    title: "Application Developer",
    company: "Pragati Finserv",
    location: "Hyderabad",
    period: "2023 - Jul 2024",
    description: "Aryabhatta 2.0 & 3.0 - B2B EMI Collections and loan onboarding applications.",
    responsibilities: [
      "Lead in the design, development, and implementation of the graphical layout and UI/UX.",
      "By developing the in-house application Aryabhatta 2.0, we eliminated the need for third-party applications to collect EMIs, thereby reducing the company's cost.",
      "As a firefighter, I developed Collection APIs (Collected over 23 Lakh+ EMIs with success rate of 96%) and API integration kit for APIs Planning to improve frontend and backend efficiency, boosting productivity and understanding. Integrated Razorpay Payment Gateway for online Payments.",
      "I developed a reusable attendance module in Aryabhatta 2.0, allowing for geolocation-based employee tracking with selfie capture for punch in/out via eye blink or manual capture in Ionic Angular.",
      "Achieved 94% initial testing success for two apps, focusing on scalability and performance."
    ]
  },
  {
    id: 3,
    title: "Software Developer",
    company: "ITUS Insurance & Brokers Private Limited",
    location: "Hyderabad",
    period: "2021 - 2023",
    description: "BASS by ITUS & Kshema - Insurance brokering and crop insurance applications.",
    responsibilities: [
      "Being a Team lead, have assumed responsibilities and worked in a fast-paced environment with 4 other team members.",
      "Enhanced an existing app's conversion rate by 60% through improved code and design.",
      "Integrated CCAvenue for payments in both the Bass by Itus and Kshema applications.",
      "Developed a Video KYC feature in 'Kshema' using Ionic Angular's Camera Preview plugin, displaying questions every 10 seconds for clients to answer, improving KYC and mitigating risks.",
      "Developed & supported the entire application lifecycle (Concept, Design, Test and release).",
      "Developed application for Web, iOS and Android platforms.",
      "Utilized Firebase for implementing push notifications in both applications, and created a Progressive Web App (PWA) for web view, deploying it through Firebase."
    ]
  }
];

export const education = [
  {
    id: 1,
    degree: "B.Tech in Computer Science",
    institution: "Vidya Jyothi Institute of Technology",
    period: "2017 - 2021",
    logo: "GraduationCap"
  },
  {
    id: 2,
    degree: "Intermediate",
    institution: "Sri Chaitanya Junior College",
    period: "2015 - 2017",
    logo: "School"
  }
];

export const projects = [
  {
    id: 1,
    name: "RM-EYE",
    description: "Real-time monitoring application for transformers, cables, motors, and other assets with IoT sensors integration.",
    technologies: ["Angular", "SignalR", "MQTT", "TypeScript", "IoT"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    link: "#"
  },
  {
    id: 2,
    name: "Aryabhatta 2.0",
    description: "B2B EMI Collections App with Razorpay integration. Collected over 23 Lakh+ EMIs and 550+ Crores.",
    technologies: ["Ionic", "Angular", "Firebase", "Razorpay"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
    link: "#"
  },
  {
    id: 3,
    name: "Aryabhatta 3.0",
    description: "Loan onboarding and disbursement application with facial liveness checks, OCR, and validations.",
    technologies: ["React", "OCR", "Facial Recognition", "TypeScript"],
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&h=600&fit=crop",
    link: "#"
  },
  {
    id: 4,
    name: "BASS by ITUS",
    description: "B2B insurance brokering app for POSPs with integration of multiple insurance companies.",
    technologies: ["Ionic", "Angular", "Firebase", "CCAvenue"],
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=600&fit=crop",
    link: "https://play.google.com/store/apps/details?id=io.itus.bass&hl=en_US"
  },
  {
    id: 5,
    name: "Kshema",
    description: "Crop insurance application with Google Maps integration and Video KYC feature.",
    technologies: ["Ionic", "Angular", "Google Maps", "Firebase"],
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop",
    link: "https://play.google.com/store/apps/details?id=app.iagri"
  },
  {
    id: 6,
    name: "VoteLogic",
    description: "Voting management application with secure authentication and real-time results.",
    technologies: ["Angular", "TypeScript", "Firebase"],
    image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=800&h=600&fit=crop",
    link: "#"
  }
];

export const services = [
  {
    id: 1,
    title: "Web Development",
    icon: "Globe",
    description: "Delivering professional web development services encompassing cutting-edge technologies, optimal performance, and a user-centric approach to drive business growth and exceed client expectations."
  },
  {
    id: 2,
    title: "Application Development",
    icon: "Smartphone",
    description: "Delivering professional application development services with a focus on quality, efficiency, and client satisfaction, while adhering to industry best practices and utilizing cutting-edge technologies."
  },
  {
    id: 3,
    title: "UI/UX Design",
    icon: "Palette",
    description: "Delivering professional UI/UX design services that enhance user satisfaction, engagement, and conversion rates through intuitive and visually appealing interfaces."
  }
];

export const awards = [
  {
    id: 1,
    title: "Excellence Award - Pragati Finserv",
    description: "In Pragati Finserv, I led the development efforts for both Aryabhatta 2.0 and Aryabhatta 3.0 applications, and I was honored with an award for my contributions."
  },
  {
    id: 2,
    title: "Employee of the Month - Rugged Monitoring",
    description: "In Rugged Monitoring, I was honored with Employee of the month for my contributions within 3 months of Joining."
  }
];

export const tools = [
  "MySQL",
  "PGAdmin",
  "Bitbucket",
  "Visual Studio Code",
  "Ionic Appflow",
  "Firebase",
  "Figma",
  "Adobe XD",
  "Cursor AI"
];

export const languages = ["English", "Hindi", "Telugu", "Khatri (Native)"];
