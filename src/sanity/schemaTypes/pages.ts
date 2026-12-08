import { defineField, defineType } from "sanity";
import { img, link, links, optStr, section, seo, str, strings, toneList, txt } from "./helpers";

const bubbleTones = toneList(["ink", "pink", "yellow", "white", "mint"]);
const laneStyles = toneList(["white", "ink", "pink", "yellow", "mint"]);

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings (header, footer)",
  type: "document",
  fields: [
    str("siteTitle", "Site title", "The default title in the browser tab."),
    txt("siteDescription", "Site description", 3, "The default description for search results."),
    str("brandName", "Your name / brand", "Shown at the left of the header."),
    str("initials", "Initials", "Shown in the round badge in the header (like JL)."),
    links("navLinks", "Menu links", "The links in the header (and the mobile menu)."),
    link("headerCta", "Header button"),
    str("footerCredit", "Footer line"),
    links("footerLinks", "Footer links"),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  fields: [
    seo(),
    section("hero", "Hero", [
      str("tag", "Yellow tag above the headline"),
      str("headlineLine1", "Headline - line 1"),
      str("headlineLine2", "Headline - line 2"),
      str("headlinePrefix", "Headline - line 3 (text before the highlighted word)"),
      str("highlight", "Highlighted word", "Shown on the yellow highlight at the end of the headline."),
      txt("description", "Paragraph", 4),
      link("primaryCta", "Main button"),
      link("secondaryCta", "Second button"),
    ]),
    section("codeWindow", "Hero code window", [
      str("fileName", "File name tab"),
      txt("code", "Code that types out", 10, "Keep lines short (around 40 characters) so it fits on phones."),
      str("testCommand", "Terminal command line"),
      str("testResult", "Terminal result line"),
      str("testsBadge", "Yellow badge text"),
      str("deployBadge", "Green badge text"),
    ], true),
    section("intents", "\"Today I want to...\" bubbles", [
      str("heading", "Heading"),
      defineField({
        name: "items",
        title: "Bubbles",
        type: "array",
        validation: (rule) => rule.max(6),
        of: [
          {
            type: "object",
            name: "bubble",
            fields: [
              str("label", "Text"),
              str("href", "Address", "A page like /work or a full web address."),
              defineField({ name: "tone", title: "Colour", type: "string", options: bubbleTones, initialValue: "ink" }),
            ],
            preview: { select: { title: "label", subtitle: "href" } },
          },
        ],
      }),
    ], true),
    section("selectedWork", "Selected work", [
      str("title", "Section title"),
      txt("blurb", "Short description", 2),
      str("seeAllLabel", "\"See all\" button text (mobile)"),
      defineField({
        name: "projects",
        title: "Projects to show",
        type: "array",
        description: "Pick and order the projects. Leave empty to show the first six projects automatically.",
        of: [{ type: "reference", to: [{ type: "project" }] }],
      }),
    ], true),
    section("skills", "My toolbox (skills)", [
      str("title", "Section title"),
      txt("blurb", "Short description", 2),
      defineField({
        name: "lanes",
        title: "Skill cards",
        type: "array",
        of: [
          {
            type: "object",
            name: "lane",
            fields: [
              str("label", "Card title"),
              defineField({
                name: "icon",
                title: "Icon",
                type: "string",
                options: { list: [{ title: "Cloud", value: "cloud" }, { title: "Code", value: "code" }, { title: "Graduation cap", value: "graduation" }], layout: "radio" },
                initialValue: "code",
              }),
              defineField({ name: "style", title: "Card colour", type: "string", options: laneStyles, initialValue: "white" }),
              optStr("highlight", "Highlight banner (optional)", "A dark banner at the top of the card, good for a certification."),
              strings("items", "Skills", "Each one becomes a chip."),
            ],
            preview: { select: { title: "label" } },
          },
        ],
      }),
    ], true),
    section("latestTutorials", "Latest tutorials", [
      str("title", "Section title"),
      txt("blurb", "Short description", 2),
      defineField({
        name: "tutorials",
        title: "Tutorials to show",
        type: "array",
        description: "Leave empty to show the three newest tutorials automatically.",
        of: [{ type: "reference", to: [{ type: "tutorial" }] }],
      }),
    ], true),
    section("training", "Developer training panel", [
      str("tag", "Yellow tag"),
      txt("heading", "Heading", 2, "Press Enter for a line break."),
      txt("body", "Paragraph", 4),
      str("buttonLabel", "Button text"),
      str("buttonHref", "Button address"),
      img("image", "Photo (optional)", "A photo of a class or session. Shown on desktop."),
    ], true),
    section("newsletter", "Newsletter signup", [
      str("heading", "Heading"),
      txt("body", "Paragraph", 3),
      str("placeholder", "Email field hint"),
      str("buttonLabel", "Button text"),
      str("sendingLabel", "Button text while sending"),
      str("successMessage", "Message after signing up"),
      str("emailRequiredError", "Error: email left empty"),
      str("emailInvalidError", "Error: email not valid"),
      img("image", "Illustration (optional)", "Shown on desktop."),
    ], true),
  ],
  preview: { prepare: () => ({ title: "Home page" }) },
});

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  fields: [
    seo(),
    str("tag", "Yellow tag"),
    txt("heading", "Headline", 2, "Press Enter for a line break."),
    txt("intro", "Intro paragraph", 5),
    img("portrait", "Portrait photo"),
    str("workTitle", "\"What I've worked on\" title"),
    defineField({
      name: "workAreas",
      title: "Work areas",
      type: "array",
      of: [
        {
          type: "object",
          name: "workArea",
          fields: [str("sector", "Sector (e.g. Fintech)"), str("projects", "Projects (e.g. LivingSpring MFB)")],
          preview: { select: { title: "sector", subtitle: "projects" } },
        },
      ],
    }),
    section("teach", "\"How I teach\" card", [str("title", "Title"), txt("body", "Text", 5)]),
    section("workWithMe", "\"Work with me\" card", [
      str("title", "Title"),
      txt("body", "Text", 5),
      str("buttonLabel", "Button text"),
      str("buttonHref", "Button address"),
    ]),
  ],
  preview: { prepare: () => ({ title: "About page" }) },
});

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact page",
  type: "document",
  fields: [
    seo(),
    str("tag", "Yellow tag"),
    txt("heading", "Headline", 2, "Press Enter for a line break."),
    txt("intro", "Intro paragraph", 3),
    section("emailCard", "Email card", [str("title", "Title"), str("value", "Your email address")]),
    section("elsewhere", "\"Elsewhere\" card", [str("title", "Title"), links("links", "Links")]),
    section("form", "Contact form", [
      str("nameLabel", "Name field label"),
      str("emailLabel", "Email field label"),
      str("interestLabel", "\"Interested in\" label"),
      str("interestPlaceholder", "\"Interested in\" hint"),
      strings("interestOptions", "\"Interested in\" options"),
      str("messageLabel", "Message field label"),
      str("submitLabel", "Send button text"),
      str("sendingLabel", "Send button text while sending"),
      str("successTitle", "Success title"),
      str("successBody", "Success message"),
      str("nameError", "Error: name too short"),
      str("emailRequiredError", "Error: email left empty"),
      str("emailInvalidError", "Error: email not valid"),
      str("interestError", "Error: nothing chosen"),
      str("messageError", "Error: message too short"),
    ], true),
  ],
  preview: { prepare: () => ({ title: "Contact page" }) },
});

export const workPage = defineType({
  name: "workPage",
  title: "Work page & project labels",
  type: "document",
  fields: [
    seo(),
    str("tag", "Yellow tag"),
    str("heading", "Headline"),
    txt("intro", "Intro paragraph", 3),
    section("caseStudy", "Labels on each project page", [
      str("backLabel", "Back link"),
      str("roleLabel", "\"Role\" label"),
      str("timelineLabel", "\"Timeline\" label"),
      str("stackLabel", "\"Stack\" label"),
      str("challengeTitle", "\"The challenge\" heading"),
      str("solutionTitle", "\"The solution\" heading"),
      str("nextLabel", "\"Next:\" text"),
      str("nextButtonLabel", "Next project button"),
    ], true),
  ],
  preview: { prepare: () => ({ title: "Work page" }) },
});

export const blogPage = defineType({
  name: "blogPage",
  title: "Blog page",
  type: "document",
  fields: [
    seo(),
    str("tag", "Yellow tag"),
    str("heading", "Headline"),
    txt("intro", "Intro paragraph", 3),
    str("emptyMessage", "Message when there are no posts"),
    str("postBackLabel", "Back link on a post"),
  ],
  preview: { prepare: () => ({ title: "Blog page" }) },
});

export const coursesPage = defineType({
  name: "coursesPage",
  title: "Tutorials & courses page",
  type: "document",
  fields: [
    seo(),
    str("tag", "Yellow tag"),
    str("heading", "Headline"),
    txt("intro", "Intro paragraph", 3),
    str("filterLabel", "Filter label (for screen readers)"),
    strings("categories", "Filter buttons", "Start with the \"show everything\" button (like All). The rest must match each tutorial's Topic exactly."),
    section("featured", "Featured course card", [
      str("meta", "Small line above the title"),
      str("title", "Title"),
      str("buttonLabel", "Button text"),
      defineField({ name: "tutorial", title: "Tutorial the button opens", type: "reference", to: [{ type: "tutorial" }] }),
      img("image", "Cover image (optional)"),
    ]),
  ],
  preview: { prepare: () => ({ title: "Tutorials & courses page" }) },
});

export const tutorialSettings = defineType({
  name: "tutorialSettings",
  title: "Tutorial page labels",
  type: "document",
  fields: [
    str("videoPlaceholder", "Text shown when a tutorial has no video"),
    str("learnTitle", "\"What you'll learn\" heading"),
    str("codeTitle", "\"Code and resources\" heading"),
    str("courseTitle", "\"In this course\" heading"),
    section("liveHelp", "Yellow \"live help\" card", [
      str("title", "Title"),
      txt("body", "Text", 2),
      str("buttonLabel", "Button text"),
      str("buttonHref", "Button address"),
    ]),
  ],
  preview: { prepare: () => ({ title: "Tutorial page labels" }) },
});

export const singletonTypes = [
  siteSettings,
  homePage,
  aboutPage,
  contactPage,
  workPage,
  blogPage,
  coursesPage,
  tutorialSettings,
];
