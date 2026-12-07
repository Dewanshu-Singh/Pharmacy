export const SCHOOL_INFO = {
  university: "Suresh Gyan Vihar University",
  school: "School of Pharmacy",
  city: "Jaipur",
  established: "2003",
  nirfRank: "#39",
  address: "Gyan Vihar Marg, Jagatpura, Jaipur, Rajasthan – 302017",
  tollFree: "1800-309-4545",
  helpline: "+91-9413345444",
  campusPhone: "+91-141-2988411 / 12",
  email: "admissions@mygyanvihar.com",
  portalUrl: "https://www.gyanvihar.org/",
};

export const TRUST_BADGES = [
  { code: "PCI", title: "PCI Approved", subtitle: "Pharmacy Council of India" },
  { code: "AICTE", title: "AICTE Recognized", subtitle: "Technical & Academic Norms" },
  {
    code: "NAAC A+",
    title: "NAAC Grade A+",
    subtitle: "Accredited University Excellence",
    image: "/images/naac.png",
  },
  {
    code: "#39",
    title: "NIRF Ranked #39",
    subtitle: "Top Pharmacy Institution",
    image: "/images/nirf.png",
  },
  { code: "NEP", title: "NEP-2020 Integrated", subtitle: "Nanotech, AI & Regulatory Electives" },
];

export const HERO_STATS = [
  { value: "40+", label: "Specialized Labs" },
  { value: "#39", label: "NIRF Pharmacy Rank" },
  { value: "2003", label: "School Established" },
  { value: "Up to 50%", label: "Merit Scholarships" },
];

export const PROGRAMS = [
  {
    key: "d-pharm",
    code: "D.Pharm",
    stepLabel: "01 · Foundation",
    levelShort: "2 Yrs · Diploma",
    tabSub: "2 Years · ₹80,000 / yr",
    annualFee: 80000,
    durationYears: 2,
    fullName: "Diploma in Pharmacy (D.Pharm)",
    officialUrl: "https://www.gyanvihar.org/school/pharmacy/d-pharmacy",
    badges: [
      { label: "Diploma Program", variant: "teal" },
      { label: "PCI & AICTE Approved", variant: "navy" },
      { label: "Fast-Track Pharmacist License", variant: "gold" },
    ],
    summary:
      "A practice-ready 2-year diploma focused on foundational pharmaceutical sciences, drug dispensing, community healthcare, and hospital pharmacy operations. Serves as the fastest pathway to become a Registered Pharmacist or laterally progress into B.Pharm.",
    metrics: [
      { label: "Duration", value: "2 Years (Full-Time)" },
      { label: "Annual Fee", value: "₹80,000 / year" },
      { label: "Minimum Age", value: "17 Years" },
      { label: "Academic Progression", value: "Registered Pharmacist / B.Pharm" },
    ],
    eligibility: [
      "Passed 10+2 examination from a recognized board with Physics & Chemistry.",
      "Mathematics (PCM) or Biology (PCB) with English as one of the subjects.",
      "Minimum age of 17 years at the time of admission as per PCI norms.",
    ],
    roles: [
      "Registered Pharmacist",
      "Retail & Community Pharmacy",
      "Hospital Pharmacy Operations",
      "Pharma Manufacturing & QC",
      "Clinical Research Support",
      "Medical Store Entrepreneurship",
    ],
    curriculumTitle: "Year-by-Year Curriculum Structure",
    curriculumColumns: [
      {
        tag: "Year I · Foundational Sciences",
        items: [
          "Pharmaceutics – I",
          "Pharmaceutical Chemistry – I",
          "Pharmacognosy",
          "Biochemistry & Clinical Pathology",
          "Human Anatomy & Physiology",
          "Health Education & Community Pharmacy",
        ],
      },
      {
        tag: "Year II · Applied Practice",
        items: [
          "Pharmaceutics – II",
          "Pharmaceutical Chemistry – II",
          "Pharmacology & Toxicology",
          "Drug Store & Business Management",
          "Pharmaceutical Jurisprudence",
          "Hospital & Clinical Pharmacy",
        ],
      },
    ],
  },
  {
    key: "b-pharm",
    code: "B.Pharm",
    stepLabel: "02 · Undergraduate",
    levelShort: "4 Yrs · Undergraduate",
    tabSub: "4 Years · ₹1,40,000 / yr",
    annualFee: 140000,
    durationYears: 4,
    fullName: "Bachelor of Pharmacy (B.Pharm)",
    officialUrl: "https://www.gyanvihar.org/school/pharmacy/b-pharmacy",
    badges: [
      { label: "Undergraduate Degree", variant: "teal" },
      { label: "PCI & AICTE Approved", variant: "navy" },
      { label: "CUET-UG / SGVUEE", variant: "gold" },
    ],
    summary:
      "A comprehensive 4-year (8-semester) undergraduate degree integrating drug design, formulation, medicinal chemistry, pharmacology, and clinical pharmacy with intensive laboratory training and mandatory 4-week industrial or community pharmacy training.",
    metrics: [
      { label: "Duration", value: "4 Years (8 Semesters)" },
      { label: "Annual Fee", value: "₹1,40,000 / year" },
      { label: "Admission Pathway", value: "CUET-UG / SGVUEE / Merit" },
      { label: "Practical Exposure", value: "4-Week Industrial Training" },
    ],
    eligibility: [
      "Passed 10+2 or equivalent (approved by AIU / COBSE / IGNOU / NIOS).",
      "English, Physics & Chemistry as compulsory subjects with Mathematics or Biology.",
      "Minimum age of 17 years at admission; accepts CUET-UG / SGVUEE scores.",
    ],
    roles: [
      "R&D & Formulation Scientist",
      "QA / QC Analyst",
      "Regulatory Affairs",
      "Drug Inspector (Govt.)",
      "Hospital & Clinical Pharmacist",
      "Pharma Production & Scale-Up",
      "M.Pharm / Pharm.D / MBA / Ph.D.",
    ],
    curriculumTitle: "Core Pillars & NEP-Aligned Integration",
    curriculumColumns: [
      {
        tag: "4 Core Pharmaceutical Pillars",
        items: [
          "Pharmaceutics: Dosage forms, manufacturing & drug delivery",
          "Pharmaceutical Chemistry: Synthesis, SAR & quality analysis",
          "Pharmacology: Drug mechanisms, therapeutics & safety",
          "Pharmacognosy: Natural products & herbal standardization",
        ],
      },
      {
        tag: "Industry & Emerging Tracks",
        items: [
          "4-week mandatory Industrial / Community Pharmacy training",
          "Nanomedicine & Biotechnology electives",
          "Artificial Intelligence in Healthcare",
          "Clinical Research, Case Studies & Regulatory Affairs",
        ],
      },
    ],
  },
  {
    key: "m-pharm",
    code: "M.Pharm",
    stepLabel: "03 · Postgraduate",
    levelShort: "2 Yrs · Postgraduate",
    tabSub: "2 Years · ₹1,20,000 / yr",
    annualFee: 120000,
    durationYears: 2,
    fullName: "Master of Pharmacy (M.Pharm)",
    officialUrl: "https://www.gyanvihar.org/school/pharmacy/m-pharmacy",
    badges: [
      { label: "Postgraduate Degree", variant: "teal" },
      { label: "Specialization: Pharmaceutics", variant: "navy" },
      { label: "CUET-PG / SGVUEE", variant: "gold" },
    ],
    summary:
      "A research-intensive 2-year (4-semester) postgraduate program specializing in Pharmaceutics — covering novel and targeted drug delivery systems, biopharmaceutics, computer-aided formulation design, regulatory affairs, and a full-year individual research thesis.",
    metrics: [
      { label: "Duration", value: "2 Years (4 Semesters)" },
      { label: "Annual Fee", value: "₹1,20,000 / year" },
      { label: "Specialization", value: "Pharmaceutics" },
      { label: "Admission Pathway", value: "SGVUEE / CUET-PG" },
    ],
    eligibility: [
      "B.Pharm degree from a PCI-approved Indian university with a minimum of 55% marks.",
      "Registered (or applied for registration) with the respective State / UT Pharmacy Council.",
      "Admission evaluation via SGVUEE or CUET-PG.",
    ],
    roles: [
      "Formulation Scientist (R&D)",
      "QA / QC Manager",
      "Regulatory Affairs Specialist",
      "Clinical Research Manager (CRO)",
      "CDSCO / FDA Roles",
      "Assistant Professor / Lecturer",
      "Ph.D. Research Scholar",
    ],
    curriculumTitle: "Semester-Wise Curriculum (Pharmaceutics)",
    curriculumColumns: [
      {
        tag: "Semester I",
        items: [
          "Modern Pharmaceutical Analytical Techniques",
          "Drug Delivery System / Modern Pharmaceutics",
          "Regulatory Affairs",
          "Pharmaceutics Practical I & Seminars",
        ],
      },
      {
        tag: "Semester II",
        items: [
          "Molecular Pharmaceutics (Nano Tech & Targeted DDS)",
          "Advanced Biopharmaceutics & Pharmacokinetics",
          "Computer-Aided Drug Delivery System",
          "Cosmetics & Cosmeceuticals + Practical II",
        ],
      },
      {
        tag: "Semesters III & IV",
        items: [
          "Research Methodology & Biostatistics",
          "Journal Clubs & Proposal Presentations",
          "Extensive Individual Research Work & Thesis",
        ],
      },
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    parameter: "Duration",
    dPharm: "2 Years (Full-Time)",
    bPharm: "4 Years (8 Semesters)",
    mPharm: "2 Years (4 Semesters)",
  },
  {
    parameter: "Annual Fee",
    dPharm: "₹80,000 / year",
    bPharm: "₹1,40,000 / year",
    mPharm: "₹1,20,000 / year",
    isFee: true,
  },
  {
    parameter: "Eligibility",
    dPharm: "10+2 PCM/PCB & English (Age 17+)",
    bPharm: "10+2 Eng, Phy, Chem + Math/Bio (Age 17+)",
    mPharm: "B.Pharm (55%+) & Council Reg.",
  },
  {
    parameter: "Entrance",
    dPharm: "Merit / Counselling",
    bPharm: "CUET-UG / SGVUEE",
    mPharm: "SGVUEE / CUET-PG",
  },
  {
    parameter: "Core Focus",
    dPharm: "Dispensing & Hospital Care",
    bPharm: "Drug Formulation, R&D & 4-Wk Training",
    mPharm: "Pharmaceutics, Nano DDS & Thesis",
  },
  {
    parameter: "Career Path",
    dPharm: "Registered Pharmacist / B.Pharm",
    bPharm: "R&D, QA/QC, Drug Inspector",
    mPharm: "Senior R&D, CRO, Academia, Ph.D.",
  },
];

export const LAB_FEATURES = [
  {
    num: "01",
    title: "Central Instrumentation Facility",
    description:
      "Equipped with HPLC systems, UV-Visible Spectrophotometers, and Dissolution Apparatus for analytical precision.",
  },
  {
    num: "02",
    title: "Dedicated Industrial Machine Room",
    description:
      "Hands-on formulation scale-up, tablet compression, coating, and dosage form evaluation.",
  },
  {
    num: "03",
    title: "Nanotechnology & Novel DDS Labs",
    description:
      "Dedicated research benches for targeted drug delivery systems, molecular pharmaceutics, and pharmacokinetics.",
  },
  {
    num: "04",
    title: "Pharmacology & Pharmacognosy Labs",
    description:
      "Comprehensive practical suites for clinical pathology, toxicology, herbal extraction, and drug screening.",
  },
];

export const RECRUITERS = [
  "Cipla Ltd.",
  "Sun Pharmaceutical Industries",
  "Sun Pharma (SPARC)",
  "Zydus Cadila Healthcare",
  "Cadila Pharmaceuticals",
  "Apex Hospitals",
  "Eternal Hospital",
];

export const CAREER_SECTORS = [
  {
    tag: "Industry & R&D",
    title: "Formulation, QA/QC & Production",
    description:
      "Lead tablet/capsule manufacturing, quality assurance, analytical method validation, and novel drug delivery R&D.",
  },
  {
    tag: "Clinical & Hospitals",
    title: "Clinical Research & Patient Care",
    description:
      "Serve as hospital pharmacists, clinical trial coordinators (CROs), pharmacovigilance officers, and patient counsellors.",
  },
  {
    tag: "Government & Regulatory",
    title: "Drug Inspector, CDSCO & Public Health",
    description:
      "Qualify for Drug Inspector postings, regulatory affairs, railways, defence healthcare, and state/central drug control agencies.",
  },
  {
    tag: "Academia & Ventures",
    title: "Ph.D., Teaching & Entrepreneurship",
    description:
      "Progress to doctoral fellowships, university teaching, or establish licensed retail and wholesale pharmaceutical enterprises.",
  },
];

export const SCHOLARSHIP_SCHEMES = [
  {
    title: "Merit-Based Tuition Waiver",
    description: "High achievers with 90%+ qualifying scores can avail up to a 50% tuition fee waiver.",
  },
  {
    title: "University President & Dr. Ambedkar – SGVU Scholarships",
    description: "Institutional fellowships recognizing exceptional academic and social merit.",
  },
  {
    title: "Need-Based & Govt. Category Schemes",
    description: "EWS financial support (with valid income proof) and Central/State SC/ST/OBC scholarships.",
  },
  {
    title: "Sibling & Alumni Family Benefits",
    description: "Special fee concessions for siblings of current students and SGVU alumni families.",
  },
];

export const ADMISSION_STEPS = [
  {
    step: "Step 01",
    title: "Online / Campus Enquiry",
    description: "Submit the 2026 enquiry form above or connect with our Jagatpura campus counsellors.",
  },
  {
    step: "Step 02",
    title: "Entrance / Merit Review",
    description: "Apply with 10+2 / B.Pharm scores, CUET-UG, CUET-PG, or SGVUEE entrance evaluation.",
  },
  {
    step: "Step 03",
    title: "Document Verification",
    description: "Verify academic transcripts, age/council registration (for M.Pharm), and category certificates.",
  },
  {
    step: "Step 04",
    title: "Scholarship & Seat Lock",
    description: "Confirm merit scholarship waiver and complete fee submission to lock your 2026 seat.",
  },
];

export const FAQS = [
  {
    question: "Are D.Pharm, B.Pharm, and M.Pharm at SGVU approved by PCI?",
    answer:
      "Yes. All pharmacy programs offered by the School of Pharmacy at Suresh Gyan Vihar University (Est. 2003) are approved by the Pharmacy Council of India (PCI) and recognized by AICTE, alongside SGVU’s NAAC accreditation and NIRF Rank 39 standing in Pharmacy.",
  },
  {
    question: "What is the difference between D.Pharm and B.Pharm? Which should I choose?",
    answer:
      "D.Pharm is a 2-year diploma (₹80,000/yr) designed as a fast-track route to become a Registered Pharmacist in retail, community, or hospital pharmacies (with the option to progress into B.Pharm later). B.Pharm is a 4-year bachelor’s degree (₹1,40,000/yr) ideal if you aim for pharmaceutical R&D, QA/QC, manufacturing, Drug Inspector roles, or postgraduate degrees like M.Pharm and Ph.D.",
  },
  {
    question: "What specialization and research exposure does M.Pharm offer?",
    answer:
      "SGVU offers a 2-year (4-semester) M.Pharm in Pharmaceutics (₹1,20,000/yr). Semesters I & II cover Modern Pharmaceutical Analytical Techniques, Molecular Pharmaceutics (Nano Tech & Targeted DDS), Advanced Biopharmaceutics, Computer-Aided DDS, and Regulatory Affairs. Semesters III & IV focus intensively on Research Methodology, Journal Clubs, and an individual Research Thesis.",
  },
  {
    question: "Which entrance exams are accepted for 2026 Pharmacy admissions?",
    answer:
      "B.Pharm accepts CUET-UG, SGVUEE, and 10+2 merit counselling. M.Pharm accepts SGVUEE or CUET-PG for candidates holding a PCI-approved B.Pharm degree with at least 55% marks and State/UT Pharmacy Council registration (or applied status).",
  },
  {
    question: "Where is the SGVU School of Pharmacy campus located?",
    answer:
      "The university campus is located at Gyan Vihar Marg, Jagatpura, Jaipur, Rajasthan – 302017. You can reach the admissions office at 1800-309-4545 (Toll-Free) or +91-9413345444.",
  },
];

export const GALLERY_CATEGORIES = [
  { key: "all", label: "All Highlights" },
  { key: "labs", label: "Pharmacy & Tech Labs" },
  { key: "campus", label: "Campus Landmarks" },
  { key: "life", label: "Student Life & Sports" },
];

export const CAMPUS_GALLERY = [
  {
    id: "pharmacy-science-day",
    src: "/images/life6.jpg",
    title: "School of Pharmacy — National Science Day",
    caption: "Pharmacy students conducting microscopy and diagnostic evaluations in lab attire.",
    category: "labs",
    featured: true,
  },
  {
    id: "pharmacy-practical-bench",
    src: "/images/life4.jpg",
    title: "Analytical & Formulation Practicals",
    caption: "Faculty-guided pharmaceutical analysis and pH instrumentation session.",
    category: "labs",
  },
  {
    id: "circular-block",
    src: "/images/campus4.jpg",
    title: "Iconic Circular Gyan Vihar Complex",
    caption: "Architectural centerpiece and lush landscaped lawns at Jagatpura, Jaipur.",
    category: "campus",
  },
  {
    id: "naac-landmark",
    src: "/images/campus1.jpg",
    title: "NAAC A+ Grade Academic Landmark",
    caption: "Celebrating academic excellence and top national accreditation at SGVU.",
    category: "campus",
  },
  {
    id: "academic-towers",
    src: "/images/campus2.jpg",
    title: "Green Campus & Academic Towers",
    caption: "Modern multi-storey academic wings surrounded by eco-friendly gardens.",
    category: "campus",
  },
  {
    id: "amphitheater",
    src: "/images/campus3.jpg",
    title: "Open-Air Amphitheater",
    caption: "Hosting academic convocations, pharmacy fests, and student gatherings.",
    category: "campus",
  },
  {
    id: "research-wing",
    src: "/images/campus5.jpg",
    title: "Academic & Research Wing",
    caption: "Dedicated classrooms, seminar halls, and research infrastructure.",
    category: "campus",
  },
  {
    id: "cricket-ground",
    src: "/images/cricket_ground.webp",
    title: "University Cricket & Sports Ground",
    caption: "Expansive athletic grounds supporting holistic student wellness.",
    category: "life",
  },
  {
    id: "ai-healthcare-lab",
    src: "/images/Life1.jpg",
    title: "Computing & AI in Healthcare Lab",
    caption: "Modern workstation labs supporting NEP-aligned bioinformatics and digital skills.",
    category: "labs",
  },
  {
    id: "student-hackathon",
    src: "/images/life3.jpg",
    title: "Innovation & Collaborative Sprints",
    caption: "Interdisciplinary problem-solving and campus innovation events.",
    category: "life",
  },
  {
    id: "cultural-orientation",
    src: "/images/life5.jpg",
    title: "Orientation & Cultural Showcase",
    caption: "Welcoming new cohorts with vibrant cultural performances at the auditorium.",
    category: "life",
  },
  {
    id: "campus-hospitality",
    src: "/images/life2.jpg",
    title: "Hands-On Skill & Vocational Studios",
    caption: "Practical training environments across SGVU’s multi-disciplinary campus.",
    category: "life",
  },
];
