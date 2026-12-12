// Content for the interactive resume (resume.html). Stops appear on the roadmap in the order listed here,
// so keep them oldest first.
//
// Fields:
//   type        "work" (square) | "teaching" (circle) | "writing" (triangle) | "education" (hexagon) | "martial" (diamond)
//   label       short name shown on the map (about 17 characters or fewer)
//   when        short date shown on the map, e.g. "2004 – 2022"
//   dates       optional longer date shown in the details, e.g. "August 2004 – May 2022"
//   title       your role, degree or the headline for this stop
//   org         company / school / publisher (and location)
//   icon        optional logo, e.g. "assets/companies/fis-icon.png" (roughly square works best; trim any margins)
//   initials    shown on the map when there's no icon (1–4 characters)
//   plate       optional; true gives a no-logo stop the same white backing the logo stops have
//   stack       optional; true writes the initials one character per line, top to bottom
//   about       optional sentence or two about the organization
//   highlights  list of accomplishments
//   tags        optional skills / technologies
//   link        optional { href: "...", text: "..." }

window.RESUME = [
  {
    type: "martial", label: "Aikido", when: "1987", initials: "合気道", stack: true, plate: true,
    title: "Started Aikido", org: "Black belt",
    highlights: [
      "Began training in Aikido in 1987",
      "Awarded the rank of Shodan (black belt) in 2008",
      "Member of the United States Aikido Federation (USAF)"
    ]
  },
  {
    type: "education", label: "SUNY Albany", when: "2002", dates: "December 2002", icon: "assets/companies/suny-icon.png", initials: "SUNY",
    title: "Bachelor's Degree, Computer Science", org: "State University of New York · Albany, NY",
    highlights: [
      "Independent research project: simulation and visualization of the IEEE 802.11a standard using C and OpenGL in a Unix environment"
    ],
    tags: ["C", "OpenGL", "Unix"]
  },
  {
    type: "work", label: "Community Bank of NJ", when: "2003 – 2004", dates: "January 2003 – August 2004", icon: "assets/companies/bank.svg", initials: "CBNJ",
    title: "Technology and Operations Support", org: "Community Bank of New Jersey · Freehold, NJ",
    about: "An eight-branch community bank with about $400 million in assets. My roles ranged from web design and project management to back-office operations and IT support.",
    highlights: [
      "Created a Visual Basic program that recouped over $50,000 in lost bank assets by interfacing with the core banking provider to generate custom safe deposit box billing notices",
      "Used SQL to prepare and deliver management reports for various areas of operation"
    ],
    tags: ["Visual Basic", "SQL", "HTML", "JavaScript", "Finance"]
  },
  {
    type: "work", label: "FIS", when: "2004 – 2022", dates: "August 2004 – May 2022", icon: "assets/companies/fis-icon.png", initials: "FIS",
    title: "Senior Software Architect", org: "Fidelity National Information Services (FIS, Metavante, Kirchman) · Maitland, FL",
    about: "A Fortune 500 financial technology provider. I was technical team lead on three Java products and provided third-tier programming support to over 300 banks and data centers.",
    highlights: [
      "Wrote and presented over 45 white papers on topics including coding standards, process automation and software enhancements",
      "Developed a test automation framework for COBOL programs using Google Blockly, XML and MQ",
      "Made OFAC scanning 10x faster by removing synchronized statements and redundant searches",
      "Built new product features, including 24x7 availability, duplicate file detection using MD5 hashing and automatic ACH/ATE file loading",
      "Implemented FlashCopy backups for the International Division to meet a multi-million-dollar development contract, and delivered ACH migrations, bank conversions and interfaces on tight timelines",
      "Developed and presented training on Unix, shell scripting, JUnit, Selenium, coding conventions, troubleshooting, OWASP, MVS and more",
      "Advised on architecture for the Bankway product on Unix/Linux",
      "Received the S.T.A.R. (Superior Talent Achieving Results) Award and three performance awards"
    ],
    tags: ["Java", "COBOL", "UNIX/Linux Shell", "SQL", "Perl", "C", "XML", "MQ", "JUnit", "Selenium", "Jenkins", "SonarQube", "HP Fortify", "Asterisk", "VB.NET", "RPG", "AS400", "MVS", "VSE", "Solaris"]
  },
  {
    type: "education", label: "M.S. Computer Science", when: "2010", dates: "December 2010", icon: "assets/companies/american-sentinel-icon.png", initials: "AS",
    title: "Master's Degree, Computer Science", org: "American Sentinel University · Aurora, CO",
    highlights: ["Graduated cum laude", "Member of the Delta Epsilon Tau Honor Society"],
    tags: ["Java", "Operating Systems", "Parallel Computing"]
  },
  {
    type: "martial", label: "Jiu-Jitsu", when: "2016", icon: "assets/companies/brazil-flag.svg", initials: "柔",
    title: "Started Brazilian Jiu-Jitsu", org: "Brown belt",
    highlights: [
      "Began training in Brazilian Jiu-Jitsu in 2016",
      "Awarded brown belt in 2026",
      "Member of the IBJJF"
    ]
  },
  {
    type: "work", label: "Centennial Bank", when: "2022 – Present", dates: "May 2022 – Present", icon: "assets/companies/centennial-icon.png", initials: "CB",
    title: "Senior Software Developer", org: "Centennial Bank / Digital Era Banking Services · Longwood, FL",
    about: "A top-100 US bank by asset size ($22+ billion) that regularly appears on the Forbes list of World's Best Banks. I'm part of a small development team specializing in financial software.",
    highlights: [
      "Develop Android and iOS mobile products in React Native with a Perl backend, used by over 150k customers with around 100k daily users, saving the bank over $1.5 million annually",
      "Develop OAUTH2 solution for integration with PLAID",
      "Develop and support Internet/Mobile Banking software as part of a small team",
      "Work with customers to gather requirements and give feedback on Agile stories",
      "Use Python for load testing with Locust and browser automation with Playwright"
    ],
    tags: ["React Native", "React", "JavaScript", "Python", "Perl", "SQL", "UNIX/Linux Shell", "Jenkins", "SonarQube", "JIRA", "Unit testing", "Automation", "Finance"]
  },
  {
    type: "education", label: "M.S. Data Analytics", when: "2023", dates: "June 2023", icon: "assets/companies/snhu-icon.png", initials: "SNHU",
    title: "Master's Degree, Information Systems: Data Analytics", org: "Southern New Hampshire University · Manchester, NH",
    highlights: ["Earned a second master's degree, focused on data analytics", "Programming done in both R and Python"],
    tags: ["R", "Python", "Statistics", "Data Analytics"]
  },
  {
    type: "writing", label: "Manning Book", when: "2025", icon: "assets/book-cover.jpg",
    title: "Co-author, Build Financial Software with Generative AI (From Scratch)", org: "Manning Publications",
    highlights: [
      "Co-authored the book with Mark Brouwer",
      "Published the companion code as an open-source repository on GitHub",
      "Volunteer reviewer for Manning, with 18+ book reviews"
    ],
    tags: ["FinTech", "Python", "Postgres", "TDD", "Generative AI"],
    link: { href: "https://www.manning.com/books/build-financial-software-with-generative-ai-from-scratch", text: "Get the book at Manning" }
  },
  {
    type: "teaching", label: "SNHU Faculty", when: "2025 – Present", dates: "June 2025 – Present", icon: "assets/companies/snhu-icon.png", initials: "SNHU",
    title: "Computer Science Adjunct Faculty", org: "Southern New Hampshire University",
    about: "A private, nonprofit, accredited university with more than 3,000 on-campus students and over 200,000 online.  I teach classes at both the graduate and undergraduate level.",
    highlights: [
      "CS-350: Emerging Systems Architectures & Technologies",
      "CS-360: Mobile Architecture & Programming",
      "CS-510: Operating Systems Principles & Applications",
      "CS-600: Software Design & Development",
      "Publish open sample code and supporting material for courses on GitHub"
    ],
    tags: ["Java", "Python", "Android", "Raspberry Pi", "Embedded systems"],
    link: { href: "index.html#teaching", text: "See the courses and repos" }
  }
];

// Cards shown below the roadmap.
window.RESUME_EXTRAS = [
  {
    title: "Certifications",
    items: [
      "Azure Cloud Fundamentals (AZ-900), 2021",
      "SAFe Certified Practitioner / Agilist, 2020",
      "Digium Certified Asterisk Administrator, 2018",
      "Six Sigma Yellow Belt, 2018",
      "JavaScript, W3Schools, 2011"
    ]
  },
  {
    title: "Honors & awards",
    items: [
      "S.T.A.R. Award (Superior Talent Achieving Results), FIS: for consistently going above and beyond to help clients and employees.",
      "Three performance awards from FIS for coding enhancements, white papers and client support.",
      "Delta Epsilon Tau Honor Society."
    ]
  },
  {
    title: "Strengths",
    items: [
      "Passion for programming and software quality using TDD/BDD.",
      "Advanced troubleshooting and problem solving.",
      "Unique solutions to challenging problems.",
      "Adapts easily; works well independently or on a team."
    ]
  }
];
