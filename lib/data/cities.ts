export type CityService = "software" | "mobile" | "custom";

export type CityProject = {
  /** Client name, or a description such as "A Chennai logistics company" if the client has not agreed to be named. */
  client: string;
  sector: string;
  /** What was built, in one or two plain sentences. */
  built: string;
  service: CityService;
  year: number;
};

export type CityInfo = {
  name: string;
  /** Opening paragraph under the H1. */
  intro: string;
  /** Real projects for clients in this city. The page is published only with at least two. */
  projects: CityProject[];
  industries: string[];
  /** How the team works with clients here: online meetings, on-site visits and how often. Must be true. */
  howWeWork: string;
  faqs: { question: string; answer: string }[];
};

/** A page is published only when it has at least this many real projects. */
const MIN_PROJECTS = 2;

// One page per city for "software development company in <city>". Coimbatore is
// covered by /services and the service pages, so it is not listed here.
//
// Every page must carry real, city-specific detail; Google treats pages that
// only swap the city name as doorway pages. Only the owner can supply the
// projects and the visit details. Until those are filled in, a city stays
// unpublished: no route, no sitemap entry, no link. Never invent clients.
export const CITIES_DATA: Record<string, CityInfo> = {
  chennai: {
    name: "Chennai",
    intro:
      "Aveon builds custom software, web applications and mobile apps for Chennai businesses from our development centre in Coimbatore. You work with the same engineers from the first requirement meeting to go-live and support.",
    projects: [],
    industries: [],
    howWeWork: "",
    faqs: [
      {
        question: "Can a Coimbatore software company work with a business in Chennai?",
        answer:
          "Yes. Requirement meetings, demos and reviews happen over video calls, and you see working software in stages throughout the project. We work in the same time zone and during the same business hours as you.",
      },
    ],
  },
  bangalore: {
    name: "Bangalore",
    intro:
      "Aveon builds custom software, web applications and mobile apps for Bangalore businesses from our development centre in Coimbatore. You get a dedicated team that stays with your project from the first requirement meeting to support after launch.",
    projects: [],
    industries: [],
    howWeWork: "",
    faqs: [],
  },
  hyderabad: {
    name: "Hyderabad",
    intro:
      "Aveon builds custom software, web applications and mobile apps for Hyderabad businesses from our development centre in Coimbatore, with the same team working on your project from start to finish.",
    projects: [],
    industries: [],
    howWeWork: "",
    faqs: [],
  },
  cochin: {
    name: "Cochin",
    intro:
      "Aveon builds custom software, web applications and mobile apps for businesses in Cochin (Kochi) from our development centre in Coimbatore, with the same team working on your project from start to finish.",
    projects: [],
    industries: [],
    howWeWork: "",
    faqs: [],
  },
  mumbai: {
    name: "Mumbai",
    intro:
      "Aveon builds custom software, web applications and mobile apps for Mumbai businesses from our development centre in Coimbatore, with the same team working on your project from start to finish.",
    projects: [],
    industries: [],
    howWeWork: "",
    faqs: [],
  },
  delhi: {
    name: "Delhi",
    intro:
      "Aveon builds custom software, web applications and mobile apps for businesses in Delhi NCR from our development centre in Coimbatore, with the same team working on your project from start to finish.",
    projects: [],
    industries: [],
    howWeWork: "",
    faqs: [],
  },
};

function isReady(city: CityInfo) {
  return city.projects.length >= MIN_PROJECTS && city.howWeWork.trim().length > 0;
}

/** Cities with enough real detail to publish. Drives the route, sitemap and /services links. */
export const citySlugs = Object.keys(CITIES_DATA).filter((slug) => isReady(CITIES_DATA[slug]));

export const cityPath = (slug: string) => `/software-development-company/${slug}`;
