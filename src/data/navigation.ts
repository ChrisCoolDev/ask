export interface NavItem {
  slug: string;
  title: string;
}

export interface NavGroup {
  id: string;
  title: string;
  items: NavItem[];
}

export const navigation: NavGroup[] = [
  {
    id: 'prologue',
    title: 'Prologue',
    items: [
      { slug: 'release-notes', title: 'Release Notes' },
      { slug: 'packages', title: 'Packages' },
      { slug: 'laravel-comparison', title: 'Coming from Laravel' },
      { slug: 'contributing', title: 'Contribution Guide' },
    ],
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    items: [
      { slug: 'installation', title: 'Installation' },
      { slug: 'configuration', title: 'Configuration' },
      { slug: 'agentic-development', title: 'Agentic Development' },
      { slug: 'directory-structure', title: 'Directory Structure' },
      { slug: 'tutorial', title: 'Starter Tutorial' },
      { slug: 'deployment', title: 'Deployment' },
    ],
  },
  {
    id: 'architecture-concepts',
    title: 'Architecture Concepts',
    items: [
      { slug: 'lifecycle', title: 'Request Lifecycle' },
      { slug: 'monad', title: 'The AskM Monad' },
      { slug: 'container', title: 'Service Container' },
      { slug: 'providers', title: 'Service Providers' },
      { slug: 'handles', title: 'Handles & Domain Layer' },
    ],
  },
  {
    id: 'the-basics',
    title: 'The Basics',
    items: [
      { slug: 'routing', title: 'Routing' },
      { slug: 'controllers', title: 'Controllers' },
      { slug: 'middleware', title: 'Middleware' },
      { slug: 'requests', title: 'Requests' },
      { slug: 'responses', title: 'Responses' },
      { slug: 'serialization', title: 'JSON Serialization' },
      { slug: 'validation', title: 'Validation' },
      { slug: 'errors', title: 'Error Handling' },
      { slug: 'logging', title: 'Logging' },
    ],
  },
  {
    id: 'security',
    title: 'Security',
    items: [
      { slug: 'authentication', title: 'Authentication & JWT' },
      { slug: 'authorization', title: 'Authorization' },
      { slug: 'hashing-and-crypto', title: 'Hashing & Cryptography' },
      { slug: 'security-headers', title: 'Security Headers & CORS' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    items: [
      { slug: 'database', title: 'Getting Started' },
      { slug: 'queries', title: 'Query Builder' },
      { slug: 'raw-sql-and-joins', title: 'Raw SQL & Joins' },
      { slug: 'transactions', title: 'Transactions & Savepoints' },
      { slug: 'pagination', title: 'Pagination' },
      { slug: 'migrations', title: 'Migrations' },
      { slug: 'seeding', title: 'Seeding & Fixtures' },
    ],
  },
  {
    id: 'digging-deeper',
    title: 'Digging Deeper',
    items: [
      { slug: 'cli', title: 'Ask CLI' },
      { slug: 'caching', title: 'Caching' },
      { slug: 'concurrency', title: 'Concurrency & STM' },
      { slug: 'queues', title: 'Background Jobs & Queues' },
      { slug: 'context', title: 'Request Context' },
      { slug: 'contracts', title: 'Contracts & Typeclasses' },
      { slug: 'events', title: 'Domain Events' },
      { slug: 'http-client', title: 'HTTP Client' },
      { slug: 'compression', title: 'Compression' },
      { slug: 'rate-limiting', title: 'Rate Limiting' },
      { slug: 'streaming', title: 'Streaming & Files' },
      { slug: 'openapi', title: 'OpenAPI & Swagger' },
      { slug: 'wai-integration', title: 'WAI & Warp Internals' },
      { slug: 'package-development', title: 'Package Development' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    items: [
      { slug: 'testing', title: 'Getting Started' },
      { slug: 'http-tests', title: 'HTTP Tests' },
      { slug: 'database-testing', title: 'Database Testing' },
      { slug: 'mocking', title: 'Mocking & Fakes' },
      { slug: 'property-testing', title: 'Property-Based Testing' },
    ],
  },
];

export interface FlatNavItem extends NavItem {
  section: string;
  groupId: string;
}

export const flatNavigation: FlatNavItem[] = navigation.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    section: group.title,
    groupId: group.id,
  })),
);

export function getPrevNext(currentSlug: string): {
  prev: FlatNavItem | null;
  next: FlatNavItem | null;
} {
  const index = flatNavigation.findIndex((item) => item.slug === currentSlug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? flatNavigation[index - 1] : null,
    next: index < flatNavigation.length - 1 ? flatNavigation[index + 1] : null,
  };
}
