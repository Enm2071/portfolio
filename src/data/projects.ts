// Shared project metadata — the parts that don't change per-locale (slug,
// tags). Title/description/domain text come from src/i18n/ui.ts via the
// `i18nKey` (e.g. "project_1" -> project_1_title / project_1_description /
// project_1_domain), keeping one source of truth instead of duplicating
// this array once for the grid and again for the detail pages.
//
// There are deliberately no images here: each project's cover is drawn in
// code from its tags (see ProjectCover.astro + src/data/stack.ts), so the
// visual says something true about the work instead of a stock photo.
export interface ProjectMeta {
  slug: string;
  i18nKey: string;
  tags: string[];
}

export const projects: ProjectMeta[] = [
  {
    slug: "thryv-nextjs-modules",
    i18nKey: "project_1",
    tags: ["Next.js", "Node.js", "React", "Express", "Tailwind"],
  },
  {
    slug: "flask-to-graphql",
    i18nKey: "project_2",
    tags: ["Python", "GraphQL", "pytest", "API Design"],
  },
  {
    slug: "django-graphql-migration",
    i18nKey: "project_7",
    tags: ["Python", "GraphQL", "pytest", "Django"],
  },
  {
    slug: "medical-clinic-management",
    i18nKey: "project_8",
    tags: ["React", "AWS", "Cognito", "Amplify", "Electron", "DynamoDB", "Lambda", "Stripe"],
  },
  {
    slug: "business-insurance-management",
    i18nKey: "project_9",
    tags: [".NET", "C#", "React", "AWS"],
  },
  {
    slug: "wordpress-micro-frontend",
    i18nKey: "project_3",
    tags: ["React", "TypeScript", "Micro-Frontend", ".NET"],
  },
  {
    slug: "admin-portal-user-management",
    i18nKey: "project_4",
    tags: ["React", "Redux", "C#", ".NET Core"],
  },
  {
    slug: "premium-reservation-app",
    i18nKey: "project_5",
    tags: ["React Native", "JavaScript", "Payments", "Mobile"],
  },
  {
    slug: "toll-management-platform",
    i18nKey: "project_6",
    tags: ["Vue.js", "React", ".NET", "Mobile", "Payments"],
  },
  {
    slug: "proyfin-personal-finance",
    i18nKey: "project_10",
    tags: ["Next.js", "TypeScript", "MUI", "Neon Postgres", "Stripe", "OpenAI", "n8n", "PWA"],
  },
  {
    slug: "alianca-erp",
    i18nKey: "project_11",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "AWS Cognito", "TanStack Query"],
  },
  {
    slug: "alianca-reportes-dgii",
    i18nKey: "project_12",
    tags: ["Next.js", "TypeScript", "MUI", "AWS Textract", "DynamoDB", "Lambda", "Stripe"],
  },
  {
    slug: "car-raffle-platform",
    i18nKey: "project_13",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "MinIO", "Docker", "n8n", "Resend"],
  },
];

export function getProjectBySlug(slug: string): ProjectMeta | undefined {
  return projects.find((p) => p.slug === slug);
}
