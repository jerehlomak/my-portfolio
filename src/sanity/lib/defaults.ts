/**
 * Built-in content. It is used when Sanity isn't connected yet (or a document hasn't been
 * created), and `npm run seed` copies it into Sanity as the starting point for editing.
 */
import type {
  AboutPageData,
  BlogPageData,
  BlogPostData,
  ContactPageData,
  CoursesPageData,
  HomePageData,
  ProjectData,
  SiteSettings,
  TutorialData,
  TutorialSettingsData,
  WorkPageData,
} from "@/sanity/lib/types";

export const defaultSiteSettings: SiteSettings = {
  siteTitle: "Jereh Lomak — Salesforce, Web & Teaching",
  siteDescription:
    "Salesforce Certified Platform Administrator and full-stack developer. I ship real products for banks, clinics and schools, and I teach others to do the same.",
  brandName: "Jereh Lomak",
  initials: "JL",
  navLinks: [
    { label: "Work", href: "/work" },
    { label: "Tutorials", href: "/tutorials" },
    { label: "Teaching", href: "/courses" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
  ],
  headerCta: { label: "Let's talk", href: "/contact" },
  footerCredit: "Made by Jereh Lomak · Founder, Trust Trio Communications",
  footerLinks: [
    { label: "Work", href: "/work" },
    { label: "Tutorials", href: "/tutorials" },
    { label: "Teaching", href: "/courses" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "YouTube", href: "https://www.youtube.com" },
  ],
};

export const defaultProjects: ProjectData[] = [
  {
    slug: "livingspring-mfb",
    title: "LivingSpring MFB",
    tags: ["Fintech", "Salesforce"],
    dot: "mint",
    coverColor: "yellow",
    blurb: "KYC, loan management and an AI assistant.",
    image: { url: "/projects/livingspring-mfb.svg", alt: "LivingSpring MFB banking dashboard and AI loan assistant" },
    outcome: "[ONE-SENTENCE SUMMARY OF THE OUTCOME]",
    role: "[YOUR ROLE]",
    timeline: "[DATES]",
    stack: "[TOOLS USED]",
    challenge: "[WHAT PROBLEM THE CLIENT HAD]",
    solution: "[WHAT YOU BUILT AND WHY]",
    screens: [],
  },
  {
    slug: "careroute",
    title: "CareRoute",
    tags: ["Healthcare", "Salesforce"],
    dot: "pink",
    coverColor: "pink",
    blurb: "A West Africa healthcare build with a deployed backend.",
    image: { url: "/projects/careroute.svg", alt: "CareRoute clinic finder with a live map route" },
    outcome: "[ONE-SENTENCE SUMMARY OF THE OUTCOME]",
    role: "[YOUR ROLE]",
    timeline: "[DATES]",
    stack: "[TOOLS USED]",
    challenge: "[WHAT PROBLEM THE CLIENT HAD]",
    solution: "[WHAT YOU BUILT AND WHY]",
    screens: [],
  },
  {
    slug: "global-grocery",
    title: "Global Grocery",
    tags: ["Retail"],
    dot: "mint",
    coverColor: "mint",
    blurb: "[ONE LINE ON WHAT YOU BUILT]",
    image: { url: "/projects/global-grocery.svg", alt: "Global Grocery online store and shopping cart" },
    outcome: "[ONE-SENTENCE SUMMARY OF THE OUTCOME]",
    role: "[YOUR ROLE]",
    timeline: "[DATES]",
    stack: "[TOOLS USED]",
    challenge: "[WHAT PROBLEM THE CLIENT HAD]",
    solution: "[WHAT YOU BUILT AND WHY]",
    screens: [],
  },
  {
    slug: "trackit-sme",
    title: "TrackIt SME",
    tags: ["SaaS"],
    dot: "sky",
    coverColor: "sky",
    blurb: "[ONE LINE ON WHAT YOU BUILT]",
    image: { url: "/projects/trackit-sme.svg", alt: "TrackIt SME finance dashboard" },
    outcome: "[ONE-SENTENCE SUMMARY OF THE OUTCOME]",
    role: "[YOUR ROLE]",
    timeline: "[DATES]",
    stack: "[TOOLS USED]",
    challenge: "[WHAT PROBLEM THE CLIENT HAD]",
    solution: "[WHAT YOU BUILT AND WHY]",
    screens: [],
  },
  {
    slug: "skoolyplus",
    title: "SkoolyPlus",
    tags: ["SaaS", "Education"],
    dot: "yellow",
    coverColor: "yellow",
    blurb: "Multi-school management platform.",
    image: { url: "/projects/skoolyplus.svg", alt: "SkoolyPlus school dashboard and parent report card" },
    outcome: "[ONE-SENTENCE SUMMARY OF THE OUTCOME]",
    role: "[YOUR ROLE]",
    timeline: "[DATES]",
    stack: "[TOOLS USED]",
    challenge: "[WHAT PROBLEM THE CLIENT HAD]",
    solution: "[WHAT YOU BUILT AND WHY]",
    screens: [],
  },
  {
    slug: "orbit-culture",
    title: "Orbit Culture",
    tags: ["Entertainment"],
    dot: "pink",
    coverColor: "ink",
    blurb: "Premium editorial website for a music label.",
    image: { url: "/projects/orbit-culture.svg", alt: "Orbit Culture music label website" },
    outcome: "[ONE-SENTENCE SUMMARY OF THE OUTCOME]",
    role: "[YOUR ROLE]",
    timeline: "[DATES]",
    stack: "[TOOLS USED]",
    challenge: "[WHAT PROBLEM THE CLIENT HAD]",
    solution: "[WHAT YOU BUILT AND WHY]",
    screens: [],
  },
];

const tutorialBase = {
  description: "[SHORT DESCRIPTION OF WHAT YOU WILL LEARN]",
  learn: ["[Key point one]", "[Key point two]", "[Key point three]"],
  codeSample: "// [Paste your code sample here]",
  lessons: ["[Lesson title]", "[Lesson title]", "[Lesson title]", "[Lesson title]"],
};

export const defaultTutorials: TutorialData[] = [
  { slug: "tutorial-1", title: "[Tutorial title goes here]", category: "Salesforce", duration: "[XX] min", thumbnail: { url: "/covers/tutorial-1.svg", alt: "Salesforce cloud with a flow of connected automation steps" }, thumbTone: "ink", ...tutorialBase },
  { slug: "tutorial-2", title: "[Tutorial title goes here]", category: "Apex", duration: "[XX] min", thumbnail: { url: "/covers/tutorial-2.svg", alt: "Apex code editor with a passing test badge" }, thumbTone: "pink", ...tutorialBase },
  { slug: "tutorial-3", title: "[Tutorial title goes here]", category: "Web", duration: "[XX] min", thumbnail: { url: "/covers/tutorial-3.svg", alt: "Browser window showing a responsive web page layout" }, thumbTone: "yellow", ...tutorialBase },
  { slug: "tutorial-4", title: "[Tutorial title goes here]", category: "Career", duration: "[XX] min", thumbnail: { url: "/covers/tutorial-4.svg", alt: "Career growth steps leading up to a job offer" }, thumbTone: "mint", ...tutorialBase },
  { slug: "tutorial-5", title: "[Tutorial title goes here]", category: "Salesforce", duration: "[XX] min", thumbnail: { url: "/covers/tutorial-5.svg", alt: "Salesforce dashboard with charts and key numbers" }, thumbTone: "sky", ...tutorialBase },
  { slug: "tutorial-6", title: "[Tutorial title goes here]", category: "Apex", duration: "[XX] min", thumbnail: { url: "/covers/tutorial-6.svg", alt: "Terminal running Apex tests with all tests passing" }, thumbTone: "pink", ...tutorialBase },
];

export const defaultBlogPosts: BlogPostData[] = [
  { slug: "post-1", title: "[Post title goes here]", category: "[Category]", publishedAt: "2025-01-01", summary: "[Two-line summary of the post.]", coverTone: "ink", coverImage: { url: "/covers/post-1.svg", alt: "Step-by-step guide checklist" }, body: [] },
  { slug: "post-2", title: "[Post title goes here]", category: "[Category]", publishedAt: "2025-01-02", summary: "[Two-line summary of the post.]", coverTone: "pink", coverImage: { url: "/covers/post-2.svg", alt: "Cheatsheet cards with short code snippets" }, body: [] },
  { slug: "post-3", title: "[Post title goes here]", category: "[Category]", publishedAt: "2025-01-03", summary: "[Two-line summary of the post.]", coverTone: "yellow", coverImage: { url: "/covers/post-3.svg", alt: "Laptop with a code editor and a coffee cup" }, body: [] },
  { slug: "post-4", title: "[Post title goes here]", category: "[Category]", publishedAt: "2025-01-04", summary: "[Two-line summary of the post.]", coverTone: "mint", coverImage: { url: "/covers/post-4.svg", alt: "Roadmap with milestones along a winding path" }, body: [] },
];

export const defaultHomePage: HomePageData = {
  hero: {
    tag: "Salesforce · Web · Teaching",
    headlineLine1: "Hi, I'm Jereh.",
    headlineLine2: "I build things",
    headlinePrefix: "that",
    highlight: "work.",
    description:
      "Salesforce Certified Platform Administrator and full-stack developer. I ship real products for banks, clinics and schools, and I teach others to do the same.",
    primaryCta: { label: "See my work", href: "/work" },
    secondaryCta: { label: "Start learning", href: "/tutorials" },
  },
  codeWindow: {
    fileName: "LoanScreening.cls",
    code: `// loan eligibility check
public with sharing class LoanScreening {
  public static Boolean isEligible(
    Applicant__c a
  ) {
    return a.KYC_Verified__c
      && a.Credit_Score__c >= 650;
  }
}`,
    testCommand: "$ sf apex run test --class-names LoanScreeningTest",
    testResult: "✓ 3 passed · 0 failed · 100% coverage",
    testsBadge: "Tests passing",
    deployBadge: "Deploy succeeded",
  },
  intents: {
    heading: "Today I want to...",
    items: [
      { label: "see the work", href: "/work", tone: "ink" },
      { label: "watch a tutorial", href: "/tutorials", tone: "pink" },
      { label: "join the training", href: "/courses", tone: "yellow" },
      { label: "hire Jereh", href: "/contact", tone: "white" },
    ],
  },
  selectedWork: {
    title: "Selected work",
    blurb: "Production projects across fintech, healthcare, retail, SaaS and entertainment.",
    seeAllLabel: "See all projects",
    projects: defaultProjects,
  },
  skills: {
    title: "My toolbox",
    blurb: "What I ship with, and what I teach.",
    lanes: [
      {
        label: "Salesforce",
        icon: "cloud",
        style: "white",
        highlight: "Salesforce Certified Platform Administrator",
        items: ["Apex", "SOQL", "Flow", "Lightning Web Components", "Security & sharing", "Data migration", "Integrations"],
      },
      {
        label: "Web",
        icon: "code",
        style: "ink",
        items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "REST APIs", "AI assistants", "Deployment"],
      },
      {
        label: "Teaching",
        icon: "graduation",
        style: "pink",
        items: [
          "Curriculum design",
          "Live coding",
          "Code reviews",
          "Mentoring",
          "Career coaching",
          "Interview prep",
          "Real-project learning",
        ],
      },
    ],
  },
  latestTutorials: {
    title: "Latest tutorials",
    blurb: "Step-by-step lessons, built from real projects.",
    tutorials: defaultTutorials.slice(0, 3),
  },
  training: {
    image: { url: "/covers/training.svg", alt: "Instructor teaching a class with code on a screen" },
    tag: "Developer training",
    heading: "Learn to build,\nthen get hired.",
    body: "My training program has placed multiple developers into the industry. Learn the way I teach: real projects, clear steps, honest feedback.",
    buttonLabel: "Join the next cohort",
    buttonHref: "/courses",
  },
  newsletter: {
    image: { url: "/covers/newsletter.svg", alt: "Envelope with sparkles" },
    heading: "Want me in your inbox?",
    body: "New tutorials, project write-ups and training dates. Once a week, only when there's something to share.",
    placeholder: "you@email.com",
    buttonLabel: "Count me in",
    sendingLabel: "Sending...",
    successMessage: "You're in. Thanks for subscribing!",
    emailRequiredError: "Enter your email",
    emailInvalidError: "That doesn't look like an email",
  },
};

export const defaultAboutPage: AboutPageData = {
  tag: "About",
  heading: "Developer,\nfounder, teacher.",
  intro:
    "I'm Jereh Lomak, a Salesforce Certified Platform Administrator and full-stack developer. I founded Trust Trio Communications and run a training program that has placed multiple developers into the industry. [YOUR STORY IN TWO OR THREE SENTENCES]",
  portrait: { url: "/covers/about-portrait.svg", alt: "Illustrated developer workspace with a laptop, plant and coffee" },
  workTitle: "What I've worked on",
  workAreas: [
    { sector: "Fintech", projects: "LivingSpring MFB" },
    { sector: "Healthcare", projects: "CareRoute" },
    { sector: "Retail", projects: "Global Grocery" },
    { sector: "SaaS", projects: "TrackIt SME, SkoolyPlus" },
    { sector: "Entertainment", projects: "Orbit Culture" },
  ],
  teach: { title: "How I teach", body: "[YOUR TEACHING APPROACH]" },
  workWithMe: {
    title: "Work with me",
    body: "[WHAT YOU OFFER: PROJECTS, TRAINING, CONSULTING]",
    buttonLabel: "Let's talk",
    buttonHref: "/contact",
  },
};

export const defaultContactPage: ContactPageData = {
  tag: "Contact",
  heading: "Let's build\nsomething.",
  intro: "Need a Salesforce or web project, or want to join the training? Send a note. [YOUR REPLY TIME]",
  emailCard: { title: "Email", value: "[YOUR EMAIL]" },
  elsewhere: {
    title: "Elsewhere",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com" },
      { label: "YouTube", href: "https://www.youtube.com" },
    ],
  },
  form: {
    nameLabel: "Your name",
    emailLabel: "Email",
    interestLabel: "I'm interested in",
    interestPlaceholder: "Choose one",
    interestOptions: ["A Salesforce project", "A web project", "Joining the training", "Something else"],
    messageLabel: "Message",
    submitLabel: "Send message",
    sendingLabel: "Sending...",
    successTitle: "Message sent!",
    successBody: "Thanks for reaching out. I'll get back to you soon.",
    nameError: "Tell me your name",
    emailRequiredError: "Enter your email",
    emailInvalidError: "That doesn't look like an email",
    interestError: "Pick what you're interested in",
    messageError: "A few more words, please (at least 10 characters)",
  },
};

export const defaultWorkPage: WorkPageData = {
  tag: "Work",
  heading: "Things I've built.",
  intro: "Production projects across fintech, healthcare, retail, SaaS and entertainment.",
  caseStudy: {
    backLabel: "All projects",
    roleLabel: "Role",
    timelineLabel: "Timeline",
    stackLabel: "Stack",
    challengeTitle: "The challenge",
    solutionTitle: "The solution",
    nextLabel: "Next:",
    nextButtonLabel: "View project",
  },
};

export const defaultBlogPage: BlogPageData = {
  tag: "Blog",
  heading: "Guides and cheatsheets.",
  intro: "Step-by-step write-ups from real projects. [EDIT THIS LINE]",
  emptyMessage: "No posts yet. Check back soon.",
  postBackLabel: "All posts",
};

export const defaultCoursesPage: CoursesPageData = {
  tag: "Tutorials & courses",
  heading: "Learn with Jereh.",
  intro: "[ONE LINE ON WHO THE LESSONS ARE FOR]",
  filterLabel: "Filter by topic",
  categories: ["All", "Salesforce", "Apex", "Web", "Career"],
  featured: {
    image: { url: "/covers/featured-course.svg", alt: "Course card with a play button and lesson list" },
    meta: "Featured · [XX] lessons",
    title: "[Course title goes here]",
    buttonLabel: "Start the course",
    tutorialSlug: "tutorial-1",
  },
};

export const defaultTutorialSettings: TutorialSettingsData = {
  videoPlaceholder: "[Video player]",
  learnTitle: "What you'll learn",
  codeTitle: "Code and resources",
  courseTitle: "In this course",
  liveHelp: {
    title: "Want live help?",
    body: "Join the next training cohort.",
    buttonLabel: "Join now",
    buttonHref: "/courses",
  },
};
