// Sorts a project's tags into the layer of the system they live in, so a
// project cover (ProjectCover.astro) and the detail page can draw the stack
// as a layered architecture diagram. Only tags that actually appear in
// src/data/projects.ts are mapped; a new, unmapped tag falls back to the
// "api" layer, so add it to TAG_LAYER when adding a project.

export type LayerId = "interface" | "api" | "data" | "cloud" | "integrations" | "testing";

export const LAYER_ORDER: LayerId[] = ["interface", "api", "data", "cloud", "integrations", "testing"];

const TAG_LAYER: Record<string, LayerId> = {
  // Interface: web, mobile and desktop clients
  "Next.js": "interface",
  React: "interface",
  "React Native": "interface",
  "Vue.js": "interface",
  TypeScript: "interface",
  JavaScript: "interface",
  Tailwind: "interface",
  "Tailwind CSS": "interface",
  MUI: "interface",
  "shadcn/ui": "interface",
  "TanStack Query": "interface",
  Redux: "interface",
  "Micro-Frontend": "interface",
  PWA: "interface",
  Electron: "interface",
  Mobile: "interface",
  // API and services
  "Node.js": "api",
  Express: "api",
  GraphQL: "api",
  Python: "api",
  Django: "api",
  ".NET": "api",
  ".NET Core": "api",
  "C#": "api",
  "API Design": "api",
  Prisma: "api",
  // Data
  PostgreSQL: "data",
  "Neon Postgres": "data",
  DynamoDB: "data",
  MinIO: "data",
  // Cloud and infrastructure
  AWS: "cloud",
  Lambda: "cloud",
  Cognito: "cloud",
  "AWS Cognito": "cloud",
  Amplify: "cloud",
  "AWS Textract": "cloud",
  Docker: "cloud",
  n8n: "cloud",
  // Third-party integrations
  Stripe: "integrations",
  OpenAI: "integrations",
  Payments: "integrations",
  Resend: "integrations",
  // Testing
  pytest: "testing",
};

export interface StackLayer {
  id: LayerId;
  tags: string[];
}

export function layersFor(tags: string[]): StackLayer[] {
  const buckets = new Map<LayerId, string[]>();
  for (const tag of tags) {
    const layer = TAG_LAYER[tag] ?? "api";
    buckets.set(layer, [...(buckets.get(layer) ?? []), tag]);
  }
  return LAYER_ORDER.filter((id) => buckets.has(id)).map((id) => ({ id, tags: buckets.get(id)! }));
}

export const layerKey = (id: LayerId) => `layer_${id}` as const;
