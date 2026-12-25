// Curated list of projects shown on the site.
// To add one: copy an entry, change the fields. `repo` is the GitHub repo name under github.com/scttech.
// Optional: `demo` (live URL), `featured: true` (wider card, sorted first),
// `logo` (a square image in assets/logos/, shown beside the title), `cover` (a book cover for a featured card).
// Categories: web | tools | mobile | learning | book
window.CATEGORIES = [
  { id: "all",      label: "All" },
  { id: "web",      label: "Web & Visualization" },
  { id: "tools",    label: "Developer Tools" },
  { id: "mobile",   label: "Mobile" },
  { id: "learning", label: "Tutorials" },
  { id: "book",     label: "Book" }
];

window.PROJECTS = [
  {
    repo: "Build_Financial_Software", featured: true, category: "book", lang: "Python",
    title: "Build Financial Software with Generative AI",
    desc: "Companion code for the Manning book that I co-authored with Mark Brouwer: building real financial software with test-driven development, Postgres and generative AI.",
    topics: ["fintech", "postgres", "python3", "tdd"],
    buy: "https://www.manning.com/books/build-financial-software-with-generative-ai-from-scratch",
    cover: "assets/book-cover.jpg"  // book cover from Manning, shown beside the text
  },
  {
    repo: "math_magic", logo: "assets/logos/math_magic.png", category: "web", lang: "JavaScript",
    title: "Math Magic",
    desc: "An interactive site that helps kids explore and enjoy math, with visuals powered by D3.js.",
    topics: ["d3js", "math", "javascript"],
    demo: "https://scttech.github.io/math_magic/"
  },
  {
    repo: "canvas_studio", logo: "assets/logos/canvas_studio.png", category: "web", lang: "JavaScript",
    title: "Canvas Studio",
    desc: "Learn and work with Lean Canvas, Business Model Canvas, SWOT, Empathy Map, Value Proposition and more, all in the browser.",
    topics: ["lean", "swot-analysis", "d3js", "html5"],
    demo: "https://scttech.github.io/canvas_studio/"
  },
  {
    repo: "wardley_maps", logo: "assets/logos/wardley_maps.png", category: "web", lang: "JavaScript",
    title: "Wardley Maps",
    desc: "Create and learn about Wardley Maps. Written in HTML, JavaScript and D3.js.",
    topics: ["wardley-maps", "d3js", "html5"],
    demo: "https://www.scttech.com/wardley_maps/index.html"
  },
  {
    repo: "domain_storytelling", logo: "assets/logos/domain_storytelling.png", category: "web", lang: "JavaScript",
    title: "Domain Storytelling Editor",
    desc: "A browser-based editor for Domain Storytelling diagrams, a collaborative technique from the domain-driven design world.",
    topics: ["domain-driven-design", "domainstorytelling", "html", "css"],
    demo: "https://www.scttech.com/domain_storytelling/index.html"
  },
  {
    repo: "algorithm_visualization", logo: "assets/logos/algorithm_visualization.png", category: "web", lang: "JavaScript",
    title: "Algorithm Visualization",
    desc: "A fun project to watch different algorithms in action, step by step.",
    topics: ["algorithms", "d3js", "javascript"],
    demo: "https://scttech.github.io/algorithm_visualization/"
  },
  {
    repo: "operating_system_concepts", logo: "assets/logos/operating_system_concepts.png", category: "web", lang: "JavaScript",
    title: "Operating System Concepts",
    desc: "An interactive site for learning how operating systems work: live D3 simulations you can tweak, quizzes and flashcards, worked problems, and hands-on Python and Docker labs.",
    topics: ["operating-system", "d3js", "c-programming", "python"],
    demo: "https://scttech.github.io/operating_system_concepts/"
  },
  {
    repo: "portfolio_analyzer", category: "web", lang: "TypeScript",
    title: "Portfolio Analyzer",
    desc: "Build and compare stock and ETF portfolios in the browser. Your data stays in local storage. For education only, not financial advice.",
    topics: ["portfolio", "etf", "typescript", "react"],
    demo: "https://www.scttech.com/portfolio_analyzer/"
  },
  {
    repo: "babylonjs_samples", category: "learning", lang: "HTML",
    title: "Babylon.js Samples",
    desc: "Learn 3D on the web with Babylon.js through small, focused examples.",
    topics: ["babylonjs", "html5", "javascript", "css"],
    demo: "https://scttech.github.io/babylonjs_samples/"
  },
  {
    repo: "system_cleaner", logo: "assets/logos/system_cleaner.png", category: "tools", lang: "Rust",
    title: "Tidy",
    desc: "A free, open-source system cleanup utility for Windows, macOS and Linux with a friendly GUI. It reports real, verifiable numbers and never deletes anything without your review. Pre-release.",
    topics: ["rust", "tauri", "cross-platform", "desktop-app"]
  },
  {
    repo: "ach_validation", logo: "assets/logos/ach_validation.png", category: "tools", lang: "TypeScript",
    title: "ACH File Validator",
    desc: "A VS Code extension to validate, preview and analyze NACHA ACH payment files, with quick fixes and metrics, entirely on your machine.",
    topics: ["ach", "nacha", "vscode-plugin", "fintech"]
  },
  {
    repo: "bai2_validation", logo: "assets/logos/bai2_validation.png", category: "tools", lang: "TypeScript",
    title: "BAI2 File Validator",
    desc: "A VS Code extension to validate, preview and analyze BAI2 bank reporting files, with metrics, entirely on your machine.",
    topics: ["bai2", "bai2-files", "vscode-plugin", "fintech"]
  },
  {
    repo: "vaadin_checker", logo: "assets/logos/vaadin_checker.png", category: "tools", lang: "TypeScript",
    title: "Vaadin Checker",
    desc: "A VS Code extension for Vaadin that provides a linter for your Java views.",
    topics: ["vscode-plugin", "vaadin", "typescript"]
  },
  {
    repo: "spring_boot_properties_checker", logo: "assets/logos/spring_boot_properties_checker.png", category: "tools", lang: "TypeScript",
    title: "Spring Boot Properties Checker",
    desc: "A VS Code extension that analyzes Spring Boot application.properties files for security issues.",
    topics: ["spring-boot", "spring-security", "vscode-extension", "java"]
  },
  {
    repo: "text_compare_tool", logo: "assets/logos/text_compare_tool.png", category: "tools", lang: "JavaScript",
    title: "Text Compare Tool",
    desc: "A web-based tool to compare files side by side.",
    topics: ["javascript", "diff"],
    demo: "https://scttech.github.io/text_compare_tool/source_compare.html"
  },
  {
    repo: "database_sizer", logo: "assets/logos/database_sizer.png", category: "tools", lang: "JavaScript",
    title: "Database Sizer",
    desc: "A small project to help estimate how big your database will get. Handy for MySQL, Postgres and Oracle.",
    topics: ["database", "mysql", "postgres", "oracle-database"],
    demo: "https://scttech.github.io/database_sizer/"
  },
  {
    repo: "GameTimer", logo: "assets/logos/gametimer.png", category: "mobile", lang: "Kotlin",
    title: "GameTimer",
    desc: "An Android app that helps kids earn and manage their video game time, with warnings on the TV and a lockout when time runs out.",
    topics: ["android", "kotlin", "webos", "smart-home"]
  },
  {
    repo: "OpenMartialArts", logo: "assets/logos/open_martial_arts.png", category: "mobile", lang: "Kotlin",
    title: "Open Martial Arts",
    desc: "An Android technique video library that a martial arts school can make its own, with its logo, colors, categories and rank tests.",
    topics: ["android", "kotlin", "martial-arts", "bjj"]
  },
  {
    repo: "open_fitness", logo: "assets/logos/open_fitness.png", category: "mobile", lang: "Kotlin",
    title: "Open Fitness",
    desc: "A mobile fitness app for Android, written in Kotlin.",
    topics: ["android", "kotlin", "fitness"]
  },
  {
    repo: "Speed_Reader", logo: "assets/logos/speed_reader.png", category: "mobile", lang: "Kotlin",
    title: "Speed Reader",
    desc: "An Android app to help you become a faster reader.",
    topics: ["kotlin-android", "speed-reading", "reading"]
  },
  {
    repo: "Android-Kotlin-Samples", category: "learning", lang: "Kotlin",
    title: "Android Kotlin Samples",
    desc: "Simple apps to explore Android development with Kotlin.",
    topics: ["android", "kotlin"]
  },
  {
    repo: "cpp_tutorial", logo: "assets/logos/cpp_tutorial.png", category: "learning", lang: "C++",
    title: "C++ Tutorial",
    desc: "A course to learn C++, from first program onward.",
    topics: ["cpp", "cpptutorials"],
    demo: "https://scttech.github.io/cpp_tutorial/"
  },
  {
    repo: "blender_tutorial", category: "learning", lang: "Python",
    title: "Blender Tutorials",
    desc: "Tutorials for Blender and scripting it with Python.",
    topics: ["blender", "blender-python"]
  },
  {
    repo: "BlocklyAsterisk", logo: "assets/logos/blockly_asterisk.png", category: "tools", lang: "JavaScript",
    title: "Blockly Asterisk",
    desc: "Using Blockly's visual blocks to develop Asterisk telephony scripts.",
    topics: ["blockly", "asterisk"],
    demo: "https://www.scttech.com/BlocklyAsterisk/"
  },
  {
    repo: "pibank", category: "tools", lang: "Python",
    title: "PiBank",
    desc: "An open-source, real-time core banking platform in Python.",
    topics: ["banking", "python3"]
  }
];

// GitHub-style language colors
window.LANG_COLORS = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572a5", Kotlin: "#a97bff",
  "C++": "#f34b7d", Rust: "#dea584", HTML: "#e34c26", Java: "#b07219"
};
