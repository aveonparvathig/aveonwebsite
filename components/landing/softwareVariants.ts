import { siteConfig } from "@/lib/constants";
import { services } from "@/lib/data/services";

// Copy for the software development ad landing pages. The base entry is
// /get-started/software; each entry in `softwareServiceVariants` is a page at
// /get-started/software/<path>, matched to one ad group.
//
// Every line repeats what the public service pages already say. Do not add
// prices, delivery times, savings figures, client counts or certifications that
// the owner has not confirmed (the FAQ data files for these services carry
// several such figures; they are deliberately not used here).

export type SoftwareVariant = {
  /** URL segment under /get-started/software; empty for the base page. */
  path: string;
  /** Sent with the enquiry so the lead email names the service. */
  service: string;
  /** Lead "interest" and the end of the notification subject line. */
  interest: string;
  subjectLabel: string;
  /** ViewContentTracker name. */
  trackingName: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  /** The h1 reads `${headlineLead} ${headlineHighlight}`; the second part is coloured. */
  headlineLead: string;
  headlineHighlight: string;
  intro: string;
  heroPoints: string[];
  whatsappMessage: string;
  formTitle: string;
  buildEyebrow: string;
  buildTitle: string;
  /** `icon` is a Heroicons-style outline path. */
  buildItems: { title: string; text: string; icon: string }[];
  whyTitle: string;
  reasons: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  closingTitle: string;
  closingText: string;
};

const iconOf = (slug: string) =>
  services.find((s) => s.slug === slug)?.icon ??
  "M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9";

const FAQ_COST = {
  q: "What does the consultation cost?",
  a: "Nothing. The first consultation is free and carries no obligation.",
};
const FAQ_NEXT = {
  q: "What happens after I send the form?",
  a: "Our team responds within one business day to fix a time to talk through your requirement.",
};
const FAQ_WHERE = {
  q: "Where are you based?",
  a: `In Coimbatore, Tamil Nadu, since ${siteConfig.stats.foundedYear}. We work with clients across India.`,
};

export const softwareBaseVariant: SoftwareVariant = {
  path: "",
  service: "software",
  interest: "Software development project",
  subjectLabel: "software development",
  trackingName: "get_started_software",
  metaTitle: "Software Development Company in Coimbatore | Aveon Infotech",
  metaDescription:
    "Custom web, mobile and business software built around the way your organisation works, from Aveon's Coimbatore development centre. Request a free consultation.",
  badge: "Free project consultation",
  headlineLead: "Software development company in Coimbatore for",
  headlineHighlight: "custom web, mobile & business software",
  intro:
    "When off-the-shelf software isn't enough, we build applications designed around the way your organisation actually works, from our Coimbatore development centre.",
  heroPoints: [
    "Web, mobile and SaaS applications",
    "From requirement study to go-live",
    "Built to work with your existing systems and data",
  ],
  whatsappMessage: "Hi Aveon, I'd like to discuss a software development project.",
  formTitle: "Tell us about your project",
  buildEyebrow: "What we build",
  buildTitle: "Software for the way your business runs",
  buildItems: services.map((s) => ({ title: s.title, text: s.text, icon: s.icon })),
  whyTitle: "We learn the process first, then build the software.",
  // As stated on /services/custom-software-development.
  reasons: [
    { title: "Business-first approach", text: "We understand your process before choosing the technology." },
    { title: "Custom architecture", text: "Software designed around your requirements, not a generic template." },
    { title: "Scalable solutions", text: "A foundation that can grow with your business." },
    { title: "End-to-end development", text: "From concept and design to deployment and ongoing support." },
  ],
  steps: [
    { title: "Send your enquiry", text: "Fill in the form. Our team responds within one business day." },
    {
      title: "Talk it through",
      text: "A free consultation to understand how your organisation works and what you need built.",
    },
    {
      title: "Get a proposed approach",
      text: "We study the requirement and come back with how we would build it.",
    },
  ],
  faqs: [
    FAQ_COST,
    {
      q: "What happens after I send the form?",
      a: "Our team responds within one business day to fix a time to talk through your project.",
    },
    {
      q: "Can it work with the systems we already use?",
      a: "Yes. We build applications to work with your existing systems and data.",
    },
    FAQ_WHERE,
  ],
  closingTitle: "Have a project in mind?",
  closingText: "Tell us what you need built and talk to our team directly.",
};

const SERVICE_STEPS: SoftwareVariant["steps"] = [
  { title: "Send your enquiry", text: "Fill in the form. Our team responds within one business day." },
  {
    title: "Talk it through",
    text: "A free consultation to understand how your operation runs today and what you need.",
  },
  {
    title: "Get a proposed approach",
    text: "We study the requirement and come back with how we would set it up for you.",
  },
];

// Copy from /services/warehouse-management-system (components/sections/WarehouseContent.tsx).
const warehouseIcon = iconOf("warehouse-management-system");
const warehouse: SoftwareVariant = {
  path: "warehouse",
  service: "warehouse",
  interest: "Warehouse management software",
  subjectLabel: "warehouse management software",
  trackingName: "get_started_software_warehouse",
  metaTitle: "Warehouse Management Software | Aveon Infotech",
  metaDescription:
    "Warehouse management software for receiving, put-away, inventory, picking, packing, dispatch and returns across one or many warehouses. Request a free consultation.",
  badge: "Free consultation",
  headlineLead: "Warehouse management software for",
  headlineHighlight: "receiving, storage, picking & dispatch",
  intro:
    "Aveon Warehouse Management System organises warehouse operations on one centralized platform, from receiving goods to final dispatch, improving stock visibility and streamlining daily operations.",
  heroPoints: [
    "Receiving, put-away, picking, packing, dispatch and returns",
    "Stock tracked across warehouses, zones, racks and bins",
    "Connects with ERP, inventory and order management",
  ],
  whatsappMessage: "Hi Aveon, I'd like to discuss warehouse management software.",
  formTitle: "Tell us about your warehouse",
  buildEyebrow: "What it covers",
  buildTitle: "Every warehouse movement in one system",
  buildItems: [
    { title: "Warehouse setup", text: "Create and manage your warehouse structure: locations, zones, racks, shelves and bins." },
    { title: "Goods receiving", text: "Record and manage incoming materials, with quantity verification and receipt status." },
    { title: "Put-away", text: "Move received products to the right storage locations." },
    { title: "Inventory control", text: "Current, available and reserved stock, with stock movements, adjustments and verification." },
    { title: "Picking", text: "Manage collecting products for orders." },
    { title: "Packing", text: "Prepare picked products for dispatch." },
    { title: "Dispatch and transfers", text: "Manage outbound operations and move inventory between warehouse locations." },
    { title: "Returns", text: "Manage products returned to the warehouse." },
    { title: "Dashboard and reports", text: "A quick overview of warehouse operations, and reports that turn warehouse data into operational insights." },
  ].map((item) => ({ ...item, icon: warehouseIcon })),
  whyTitle: "One warehouse. Every movement. Complete control.",
  reasons: [
    { title: "Centralized management", text: "Manage warehouse operations through one platform." },
    { title: "Better stock visibility", text: "Track inventory across warehouses and locations." },
    { title: "Multi-warehouse ready", text: "Manage multiple warehouse locations in a connected environment." },
    { title: "Order integration", text: "Connect customer orders with warehouse fulfilment." },
  ],
  steps: SERVICE_STEPS,
  faqs: [
    FAQ_COST,
    {
      q: "Can it manage more than one warehouse?",
      a: "Yes. Multiple warehouse locations are managed in one connected system, including transfers between them.",
    },
    {
      q: "Does it connect with our other systems?",
      a: "Yes. It connects with ERP, inventory and order management, so customer orders reach warehouse fulfilment.",
    },
    {
      q: "Which businesses is it for?",
      a: "Retail and e-commerce, manufacturing, wholesale and distribution, logistics and 3PL, healthcare, food and FMCG, and automotive.",
    },
    FAQ_NEXT,
    FAQ_WHERE,
  ],
  closingTitle: "Want better control of your warehouse?",
  closingText: "Tell us how your warehouse runs today and talk to our team directly.",
};

// Copy from /services/order-management-system (components/sections/OrderManagementContent.tsx).
const orderIcon = iconOf("order-management-system");
const orderManagement: SoftwareVariant = {
  path: "order-management",
  service: "order-management",
  interest: "Order management software",
  subjectLabel: "order management software",
  trackingName: "get_started_software_order_management",
  metaTitle: "Order Management Software | Aveon Infotech",
  metaDescription:
    "Order management software that brings the whole order lifecycle onto one platform, from order creation to fulfilment, delivery, returns and reporting. Request a free consultation.",
  badge: "Free consultation",
  headlineLead: "Order management software for",
  headlineHighlight: "every order, from capture to delivery",
  intro:
    "Aveon Order Management System brings the complete order lifecycle onto one connected platform, from order creation and validation to inventory, fulfilment, delivery, returns and reporting.",
  heroPoints: [
    "Orders from multiple channels on one platform",
    "Every order tracked from creation to completion",
    "Connects with ERP, CRM, inventory and accounting",
  ],
  whatsappMessage: "Hi Aveon, I'd like to discuss order management software.",
  formTitle: "Tell us about your orders",
  buildEyebrow: "What it covers",
  buildTitle: "The whole order lifecycle in one system",
  buildItems: [
    { title: "Order creation", text: "Create and manage orders from any business channel." },
    { title: "Order processing", text: "Move orders through predefined business stages." },
    { title: "Customer management", text: "Maintain customer information alongside their orders." },
    { title: "Product and catalogue", text: "Manage the products associated with your orders." },
    { title: "Inventory integration", text: "Connect orders with stock availability." },
    { title: "Order fulfilment", text: "Manage the operational journey after an order is confirmed." },
    { title: "Order tracking", text: "Track every order from creation to completion." },
    { title: "Returns and cancellation", text: "Manage post-order activities through structured workflows." },
    { title: "Dashboard and reports", text: "A real-time operational view of order activity, and useful business reports from order information." },
  ].map((item) => ({ ...item, icon: orderIcon })),
  whyTitle: "One platform. Every order. Complete visibility.",
  reasons: [
    { title: "Complete order lifecycle", text: "Manage orders from creation to completion." },
    { title: "Multi-channel ready", text: "Bring orders from multiple channels into one platform." },
    { title: "Integrated operations", text: "Connect orders with ERP, CRM, inventory, accounting and other systems." },
    { title: "Scalable", text: "Start with core order management and expand as your business grows." },
  ],
  steps: SERVICE_STEPS,
  faqs: [
    FAQ_COST,
    {
      q: "Can it take orders from more than one channel?",
      a: "Yes. Orders from multiple channels come into one platform.",
    },
    {
      q: "Does it connect with our other systems?",
      a: "Yes. Orders connect with ERP, CRM, inventory, accounting and other systems.",
    },
    {
      q: "Which businesses is it for?",
      a: "Retail and e-commerce, wholesale and distribution, manufacturing, food and restaurant, healthcare, logistics and service businesses.",
    },
    FAQ_NEXT,
    FAQ_WHERE,
  ],
  closingTitle: "Want every order in one place?",
  closingText: "Tell us how you handle orders today and talk to our team directly.",
};

/** Pages under /get-started/software/<path>. */
export const softwareServiceVariants: SoftwareVariant[] = [warehouse, orderManagement];

export function getSoftwareServiceVariant(path: string): SoftwareVariant | undefined {
  return softwareServiceVariants.find((v) => v.path === path);
}
