// GROQ queries. Arrays are coalesced to [] so components never have to null-check them.

const img = (field: string) => `"${field}": ${field}{ "url": asset->url, alt }`;

const projectFields = `
  "slug": slug.current,
  title,
  "tags": coalesce(tags, []),
  "dot": coalesce(dot, "mint"),
  "coverColor": coalesce(coverColor, "yellow"),
  blurb,
  "image": coverImage{ "url": asset->url, alt }
`;
const projectCardShape = `{ ${projectFields} }`;

const tutorialFields = `
  "slug": slug.current,
  title,
  category,
  duration,
  "thumbTone": coalesce(thumbTone, "ink"),
  "thumbnail": thumbnail{ "url": asset->url, alt }
`;
const tutorialCardShape = `{ ${tutorialFields} }`;

const blogFields = `
  "slug": slug.current,
  title,
  category,
  publishedAt,
  summary,
  "coverTone": coalesce(coverTone, "ink"),
  "coverImage": coverImage{ "url": asset->url, alt }
`;
const blogCardShape = `{ ${blogFields} }`;

export const siteSettingsQuery = `*[_id == "siteSettings"][0]{
  siteTitle, siteDescription, brandName, initials,
  "navLinks": coalesce(navLinks, []),
  headerCta,
  footerCredit,
  "footerLinks": coalesce(footerLinks, [])
}`;

export const homePageQuery = `*[_id == "homePage"][0]{
  seo, hero, codeWindow,
  "intents": intents{ heading, "items": coalesce(items, []) },
  "selectedWork": selectedWork{
    title, blurb, seeAllLabel,
    "projects": select(
      count(projects) > 0 => projects[]->${projectCardShape},
      *[_type == "project"] | order(order asc, _createdAt asc)[0...6]${projectCardShape}
    )
  },
  "skills": skills{
    title, blurb,
    "lanes": coalesce(lanes[]{ label, icon, style, highlight, "items": coalesce(items, []) }, [])
  },
  "latestTutorials": latestTutorials{
    title, blurb,
    "tutorials": select(
      count(tutorials) > 0 => tutorials[]->${tutorialCardShape},
      *[_type == "tutorial"] | order(publishedAt desc, order asc)[0...3]${tutorialCardShape}
    )
  },
  "training": training{ tag, heading, body, buttonLabel, buttonHref, ${img("image")} },
  "newsletter": newsletter{
    heading, body, placeholder, buttonLabel, sendingLabel, successMessage,
    emailRequiredError, emailInvalidError, ${img("image")}
  }
}`;

export const aboutPageQuery = `*[_id == "aboutPage"][0]{
  seo, tag, heading, intro, ${img("portrait")}, workTitle,
  "workAreas": coalesce(workAreas, []),
  teach, workWithMe
}`;

export const contactPageQuery = `*[_id == "contactPage"][0]{
  seo, tag, heading, intro, emailCard,
  "elsewhere": elsewhere{ title, "links": coalesce(links, []) },
  "form": form{
    nameLabel, emailLabel, interestLabel, interestPlaceholder,
    "interestOptions": coalesce(interestOptions, []),
    messageLabel, submitLabel, sendingLabel, successTitle, successBody,
    nameError, emailRequiredError, emailInvalidError, interestError, messageError
  }
}`;

export const workPageQuery = `*[_id == "workPage"][0]{ seo, tag, heading, intro, caseStudy }`;

export const blogPageQuery = `*[_id == "blogPage"][0]{ seo, tag, heading, intro, emptyMessage, postBackLabel }`;

export const coursesPageQuery = `*[_id == "coursesPage"][0]{
  seo, tag, heading, intro, filterLabel,
  "categories": coalesce(categories, []),
  "featured": featured{
    meta, title, buttonLabel,
    "tutorialSlug": tutorial->slug.current,
    ${img("image")}
  }
}`;

export const tutorialSettingsQuery = `*[_id == "tutorialSettings"][0]{
  videoPlaceholder, learnTitle, codeTitle, courseTitle, liveHelp
}`;

export const projectsQuery = `*[_type == "project" && defined(slug.current)] | order(order asc, _createdAt asc)${projectCardShape}`;

export const projectQuery = `*[_type == "project" && slug.current == $slug][0]{
  ${projectFields},
  outcome, role, timeline, stack, challenge, solution,
  ${img("heroImage")},
  "screens": coalesce(screens[]{ "url": asset->url, alt }, [])
}`;

export const tutorialsQuery = `*[_type == "tutorial" && defined(slug.current)] | order(order asc, publishedAt desc)${tutorialCardShape}`;

export const tutorialQuery = `*[_type == "tutorial" && slug.current == $slug][0]{
  ${tutorialFields},
  description, videoUrl, codeSample,
  "learn": coalesce(learn, []),
  "lessons": coalesce(lessons, [])
}`;

export const blogPostsQuery = `*[_type == "blogPost" && defined(slug.current)] | order(publishedAt desc)${blogCardShape}`;

export const blogPostQuery = `*[_type == "blogPost" && slug.current == $slug][0]{
  ${blogFields},
  "body": coalesce(body[]{ ..., _type == "image" => { ..., "url": asset->url } }, [])
}`;
