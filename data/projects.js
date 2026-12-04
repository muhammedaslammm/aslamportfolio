import legacy from "./legacyProjects";
const stack = ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"];
const demo = (name) => ({
  image: `/projects/${name}/${name}-1.webp`,
  gallery: [`/demo/${name}-detail.svg`],
  video: `/projects/${name}/${name}.mp4`,
  placeholder: true,
});
const featured = [
  {
    slug: "convention-center-management-system",
    title: "Gardenia Convention Center Management System",
    category: "Business application",
    status: "In production",
    role: "Independent full-stack developer",
    description:
      "A custom convention center management system that simplifies event bookings, venue scheduling, payment tracking and enquiry management.",
    problem:
      "The administration needs to coordinate shared venues, staff responsibilities and event-related records without conflicting bookings.",
    solution:
      "A dedicated administration panel and public website, with booking workflows built around the venue’s operational rules.",
    highlights: [
      [
        "Booking & Scheduling",
        "Cross-venue conflict detection, configurable preparation and cleanup buffers, daily booking limits and event rescheduling.",
      ],
      [
        "Financial Management",
        "Event-based payment recording, outstanding balance tracking and operational reporting.",
      ],
      [
        "Access Control",
        "Role-based authorization, ownership-based permissions and time-sensitive restrictions on event modifications.",
      ],
      [
        "Public Integration",
        "Real-time venue availability checks, online enquiry submissions and dynamic gallery management through the public-facing website.",
      ],
      [
        "Event Lifecycle",
        "Structured workflows for temporary reservations, booking confirmations, event modifications, cancellations and automated email notifications.",
      ],
    ],
    tech_stack: stack,
    public: legacy[0].public,
    ...demo("gardenia"),
  },
  {
    slug: "gas-agency-management",
    title: "Gas Agency Management",
    category: "Multi-tenant application",
    status: "Phase 1 completed",
    role: "Independent full-stack developer",
    description:
      "A multi-tenant management system designed to streamline gas agency operations, including cylinder inventory, sales, purchases, customer accounts and payment tracking.",
    problem:
      "Agencies need to track different cylinder states, outstanding returns, customer balances and sales in a consistent workflow.",
    solution:
      "An organization-scoped application combining inventory, customers, sales, purchases and payments.",
    highlights: [
      [
        "Multi-tenancy",
        "Organization-scoped business records and user access.",
      ],
      [
        "Inventory",
        "Filled, empty and defective cylinder tracking, alongside other products.",
      ],
      [
        "Sales",
        "Customer-specific discounts, returns and chargeable quantities.",
      ],
      [
        "Accounts",
        "Customer balances, outstanding cylinders and payment records.",
      ],
    ],
    tech_stack: stack,
    ...demo("gas-agency"),
  },
  {
    slug: "convention-center-platform",
    title: "Convention Center Platform",
    category: "Multi-tenant application",
    status: "In development",
    role: "Independent developer",
    description:
      "A reusable multi-tenant platform designed to help convention centers manage event bookings, venue availability, scheduling, payments and day-to-day operations within a shared application with organization-level data isolation.",
    problem:
      "Different convention centers have similar scheduling and administrative needs but require separate operational data.",
    solution:
      "The project aims to generalize venue management workflows into a multi-organization platform. Implementation is ongoing.",
    highlights: [
      [
        "Multi-tenant Architecture",
        "A shared application supporting multiple convention centers with organization-level data isolation.",
      ],
      [
        "Booking & Scheduling",
        "Venue-specific conflict detection, configurable booking buffers and daily booking restrictions.",
      ],
      [
        "Event Lifecycle",
        "Structured workflows for reservations, booking confirmations, modifications, rescheduling and cancellations.",
      ],
      [
        "Financial Management",
        "Event-based payment recording, outstanding balance tracking and operational reporting.",
      ],
      [
        "Access Control",
        "Organization-scoped user management, role-based authorization and operational permissions.",
      ],
    ],
    tech_stack: [],
    ...demo("convapp"),
  },
];
export const otherProjects = legacy.map((p) => ({
  ...p,
  category: p.id <= 3 ? "Professional work" : "Website",
  status: "Completed",
  role: p.id <= 3 ? "Development team contributor" : "Web developer",
  tech_stack: [...new Set(p.tech_stack)],
  problem: "",
  solution: p.description,
  highlights: [],
  gallery: [],
  placeholder: false,
  github: null,
}));

export const projects = [...featured, ...otherProjects];
export { featured };
export default projects;
