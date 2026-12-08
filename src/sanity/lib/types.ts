import type { PortableTextBlock } from "next-sanity";

export type Link = { label: string; href: string };
export type Img = { url: string; alt?: string };
export type Seo = { title?: string; description?: string };

export type BubbleTone = "ink" | "pink" | "yellow" | "white" | "mint";
export type CoverColor = "yellow" | "pink" | "mint" | "sky" | "ink";
export type DotTone = "mint" | "pink" | "sky" | "yellow";
export type ThumbTone = "ink" | "pink" | "yellow" | "mint" | "sky";
export type LaneStyle = "white" | "ink" | "pink" | "yellow" | "mint";
export type LaneIcon = "cloud" | "code" | "graduation";

export type SiteSettings = {
  siteTitle: string;
  siteDescription: string;
  brandName: string;
  initials: string;
  navLinks: Link[];
  headerCta: Link;
  footerCredit: string;
  footerLinks: Link[];
};

export type ProjectCardData = {
  slug: string;
  title: string;
  tags: string[];
  dot: DotTone;
  coverColor: CoverColor;
  blurb: string;
  image?: Img;
};

export type ProjectData = ProjectCardData & {
  outcome?: string;
  role?: string;
  timeline?: string;
  stack?: string;
  challenge?: string;
  solution?: string;
  heroImage?: Img;
  screens: Img[];
};

export type TutorialCardData = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  thumbTone: ThumbTone;
  thumbnail?: Img;
};

export type TutorialData = TutorialCardData & {
  description?: string;
  videoUrl?: string;
  learn: string[];
  codeSample?: string;
  lessons: string[];
};

export type BlogPostCardData = {
  slug: string;
  title: string;
  category: string;
  publishedAt?: string;
  summary: string;
  coverTone: ThumbTone;
  coverImage?: Img;
};

export type BlogPostData = BlogPostCardData & {
  body: PortableTextBlock[];
};

export type SkillLane = {
  label: string;
  icon: LaneIcon;
  style: LaneStyle;
  highlight?: string;
  items: string[];
};

export type HomePageData = {
  seo?: Seo;
  hero: {
    tag: string;
    headlineLine1: string;
    headlineLine2: string;
    headlinePrefix: string;
    highlight: string;
    description: string;
    primaryCta: Link;
    secondaryCta: Link;
  };
  codeWindow: {
    fileName: string;
    code: string;
    testCommand: string;
    testResult: string;
    testsBadge: string;
    deployBadge: string;
  };
  intents: { heading: string; items: (Link & { tone: BubbleTone })[] };
  selectedWork: { title: string; blurb: string; seeAllLabel: string; projects: ProjectCardData[] };
  skills: { title: string; blurb: string; lanes: SkillLane[] };
  latestTutorials: { title: string; blurb: string; tutorials: TutorialCardData[] };
  training: {
    tag: string;
    heading: string;
    body: string;
    buttonLabel: string;
    buttonHref: string;
    image?: Img;
  };
  newsletter: {
    heading: string;
    body: string;
    placeholder: string;
    buttonLabel: string;
    sendingLabel: string;
    successMessage: string;
    emailRequiredError: string;
    emailInvalidError: string;
    image?: Img;
  };
};

export type AboutPageData = {
  seo?: Seo;
  tag: string;
  heading: string;
  intro: string;
  portrait?: Img;
  workTitle: string;
  workAreas: { sector: string; projects: string }[];
  teach: { title: string; body: string };
  workWithMe: { title: string; body: string; buttonLabel: string; buttonHref: string };
};

export type ContactPageData = {
  seo?: Seo;
  tag: string;
  heading: string;
  intro: string;
  emailCard: { title: string; value: string };
  elsewhere: { title: string; links: Link[] };
  form: {
    nameLabel: string;
    emailLabel: string;
    interestLabel: string;
    interestPlaceholder: string;
    interestOptions: string[];
    messageLabel: string;
    submitLabel: string;
    sendingLabel: string;
    successTitle: string;
    successBody: string;
    nameError: string;
    emailRequiredError: string;
    emailInvalidError: string;
    interestError: string;
    messageError: string;
  };
};

export type WorkPageData = {
  seo?: Seo;
  tag: string;
  heading: string;
  intro: string;
  caseStudy: {
    backLabel: string;
    roleLabel: string;
    timelineLabel: string;
    stackLabel: string;
    challengeTitle: string;
    solutionTitle: string;
    nextLabel: string;
    nextButtonLabel: string;
  };
};

export type BlogPageData = {
  seo?: Seo;
  tag: string;
  heading: string;
  intro: string;
  emptyMessage: string;
  postBackLabel: string;
};

export type CoursesPageData = {
  seo?: Seo;
  tag: string;
  heading: string;
  intro: string;
  filterLabel: string;
  categories: string[];
  featured: {
    meta: string;
    title: string;
    buttonLabel: string;
    tutorialSlug?: string;
    image?: Img;
  };
};

export type TutorialSettingsData = {
  videoPlaceholder: string;
  learnTitle: string;
  codeTitle: string;
  courseTitle: string;
  liveHelp: { title: string; body: string; buttonLabel: string; buttonHref: string };
};
