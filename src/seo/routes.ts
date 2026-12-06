// Every indexable URL on the site, with its <head> metadata and JSON-LD.
// Used by the client router, the build-time prerenderer and the sitemap.
import { programList } from "../data/programPages";
import { blogPosts } from "../data/blogPosts";
import { faqData } from "../data/faq";
import { COURSE } from "../data/course";
import { courseFaqs } from "../data/courseFaq";
import { ONLINE, onlineFaqs } from "../data/onlineProgram";
import { OG_IMAGE, type SiteImage } from "../data/images";
import {
  articleSchema,
  breadcrumbSchema,
  courseSchema,
  faqSchema,
  founderProfileSchema,
  founderSchema,
  localBusinessSchema,
  serviceSchema,
  websiteSchema,
} from "./schema";

export type PageKind =
  | { kind: "home" }
  | { kind: "program"; slug: (typeof programList)[number]["slug"] }
  | { kind: "about" }
  | { kind: "founder" }
  | { kind: "contact" }
  | { kind: "blog" }
  | { kind: "post"; slug: string }
  | { kind: "course" }
  | { kind: "online" }
  | { kind: "login" }
  | { kind: "learn" }
  | { kind: "manual" }
  | { kind: "notFound" };

export interface Crumb {
  name: string;
  path: string;
}

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  page: PageKind;
  ogType?: "website" | "article";
  ogImage?: string;
  breadcrumbs?: Crumb[];
  schema: object[];
  /** Image to <link rel="preload"> (the LCP image) */
  preloadImage?: SiteImage;
  /** sitemap <lastmod>, bump when the page content changes */
  lastmod: string;
  noindex?: boolean;
}

const home: Crumb = { name: "Home", path: "/" };
const withCrumbs = (crumbs: Crumb[], schema: object[]) => [
  ...schema,
  breadcrumbSchema(crumbs),
];

const SITE_UPDATED = "2026-11-24";

export const routes: RouteMeta[] = [
  {
    path: "/",
    title: "Calisthenics in Hyderabad | Indian Calisthenics School",
    description:
      "Calisthenics academy in Madhapur near Mindspace & HITEC City, Hyderabad. Beginner to advanced batches, kids training, personal training, parkour.",
    page: { kind: "home" },
    schema: [localBusinessSchema(), websiteSchema(), faqSchema(faqData)],
    lastmod: SITE_UPDATED,
  },
  ...programList.map((p): RouteMeta => {
    const crumbs = [home, { name: p.name, path: p.path }];
    return {
      path: p.path,
      title: p.title,
      description: p.description,
      page: { kind: "program", slug: p.slug },
      breadcrumbs: crumbs,
      schema: withCrumbs(crumbs, [serviceSchema(p), faqSchema(p.faqs)]),
      preloadImage: p.image,
      lastmod: SITE_UPDATED,
    };
  }),
  {
    path: ONLINE.path,
    title: "40-Minute Military Bodyweight Workout Online | ICS",
    description:
      "Live 40-minute military-style bodyweight (calisthenics) workout from home, Mon–Fri, morning and evening. For busy office workers and founders. Beginners welcome. 3 free sessions.",
    page: { kind: "online" },
    breadcrumbs: [home, { name: ONLINE.shortName, path: ONLINE.path }],
    schema: withCrumbs([home, { name: ONLINE.shortName, path: ONLINE.path }], [
      faqSchema(onlineFaqs),
    ]),
    lastmod: "2026-12-07",
  },
  {
    path: "/about",
    title: "About Indian Calisthenics School, Madhapur, Hyderabad",
    description:
      "Indian Calisthenics School in Madhapur, Hyderabad was founded by Aman Bisht, a several-time national calisthenics champion who has represented India 3 times.",
    page: { kind: "about" },
    breadcrumbs: [home, { name: "About", path: "/about" }],
    schema: [founderSchema(), breadcrumbSchema([home, { name: "About", path: "/about" }])],
    lastmod: SITE_UPDATED,
  },
  {
    path: "/aman-bisht",
    title: "Aman Bisht | Founder, Indian Calisthenics School",
    description:
      "Aman Bisht: several-time national calisthenics champion who has represented India three times. Founder of Indian Calisthenics School and Hyderabad Calisthenics.",
    page: { kind: "founder" },
    breadcrumbs: [home, { name: "About", path: "/about" }, { name: "Aman Bisht", path: "/aman-bisht" }],
    schema: withCrumbs(
      [home, { name: "About", path: "/about" }, { name: "Aman Bisht", path: "/aman-bisht" }],
      [founderProfileSchema()],
    ),
    lastmod: SITE_UPDATED,
  },
  {
    path: "/contact",
    title: "Contact Indian Calisthenics School, Madhapur, Hyderabad",
    description:
      "Address, timings, map, WhatsApp and email for Indian Calisthenics School in Madhapur, near Mindspace and HITEC City, Hyderabad 500081.",
    page: { kind: "contact" },
    breadcrumbs: [home, { name: "Contact", path: "/contact" }],
    schema: withCrumbs([home, { name: "Contact", path: "/contact" }], [
      localBusinessSchema(),
    ]),
    lastmod: SITE_UPDATED,
  },
  {
    path: "/blog",
    title: "Calisthenics Blog | Indian Calisthenics School, Hyderabad",
    description:
      "Calisthenics guides from Indian Calisthenics School, Hyderabad: how to start as a beginner, kids training, and freestyle calisthenics and parkour.",
    page: { kind: "blog" },
    breadcrumbs: [home, { name: "Blog", path: "/blog" }],
    schema: [breadcrumbSchema([home, { name: "Blog", path: "/blog" }])],
    lastmod: blogPosts.map((p) => p.dateModified).sort().at(-1)!,
  },
  ...blogPosts.map((post): RouteMeta => {
    const crumbs = [
      home,
      { name: "Blog", path: "/blog" },
      { name: post.title, path: post.path },
    ];
    return {
      path: post.path,
      title: post.seoTitle,
      description: post.description,
      page: { kind: "post", slug: post.slug },
      ogType: "article",
      breadcrumbs: crumbs,
      schema: withCrumbs(crumbs, [articleSchema(post)]),
      lastmod: post.dateModified,
    };
  }),
  {
    path: COURSE.path,
    title: "Calisthenics Trainer Certification Online | ICS",
    description:
      "Online calisthenics course and trainer certification by Indian Calisthenics School. 3 stages: Foundation, Development, Mastery. Learn at your pace on your phone.",
    page: { kind: "course" },
    breadcrumbs: [home, { name: "Online Course", path: COURSE.path }],
    schema: withCrumbs([home, { name: "Online Course", path: COURSE.path }], [
      courseSchema(),
      faqSchema(courseFaqs),
    ]),
    lastmod: SITE_UPDATED,
    // Hidden from Google until launch (flip COURSE.listed in src/data/course.ts)
    noindex: !COURSE.listed,
  },
  {
    path: "/login",
    title: "Log in | Indian Calisthenics School Online Course",
    description: "Log in to your Indian Calisthenics School online course with a one-time email code or Google.",
    page: { kind: "login" },
    schema: [],
    lastmod: SITE_UPDATED,
    noindex: true,
  },
  {
    path: "/learn",
    title: "My Course | Indian Calisthenics School",
    description: "Watch your calisthenics course lessons and track your progress.",
    page: { kind: "learn" },
    schema: [],
    lastmod: SITE_UPDATED,
    noindex: true,
  },
  {
    path: "/manual",
    title: "Course Manual | Indian Calisthenics School",
    description: "Read the Calisthenics Trainer Certification course manual online.",
    page: { kind: "manual" },
    schema: [],
    lastmod: SITE_UPDATED,
    noindex: true,
  },
];

export const notFoundRoute: RouteMeta = {
  path: "/404",
  title: "Page Not Found | Indian Calisthenics School",
  description: "This page doesn't exist. Explore calisthenics training at Indian Calisthenics School, Madhapur, Hyderabad.",
  page: { kind: "notFound" },
  schema: [],
  lastmod: SITE_UPDATED,
  noindex: true,
};

export const normalizePath = (path: string) =>
  path.length > 1 ? path.replace(/\/+$/, "") : path;

export const findRoute = (path: string) =>
  routes.find((r) => r.path === normalizePath(path)) ?? notFoundRoute;

export const DEFAULT_OG_IMAGE = OG_IMAGE;
