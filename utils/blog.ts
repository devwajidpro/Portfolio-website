import type { BlogPost } from "@/types";
import { siteConfig } from "@/utils/site";

export const blogPosts: BlogPost[] = [
  {
    slug: "javascript-fundamentals-every-developer-should-know",
    title: "JavaScript Fundamentals Every Developer Should Know",
    description: "Master essential JavaScript concepts, including variables, data types, functions, scope, hoisting, arrays, objects, DOM manipulation, and asynchronous JavaScript with practical examples.",
    date: "2026-12-07T06:00:00Z",
    url: `${siteConfig.blogUrl}/javascript-fundamentals-every-developer-should-know`,
  },
  {
    slug: "typescript-for-react-developers-props-state-and-api-responses-without-any",
    title: "TypeScript for React Developers: Props, State and API Responses Without `any`",
    description: "Learn practical TypeScript for React: type props, useState, events and API responses with unknown and type guards — no any, with real code examples.",
    date: "2026-12-11T06:00:00Z",
    url: `${siteConfig.blogUrl}/typescript-for-react-developers-props-state-and-api-responses-without-any`,
  },
  {
    slug: "nextjs-app-router-server-components-vs-client-components-practical-guide",
    title: "Next.js App Router: Server Components vs Client Components — A Practical Guide",
    description:
      "Learn when to use Server Components and Client Components in the Next.js App Router, with practical code, data-fetching patterns, and common mistakes to avoid.",
    date: "2026-12-12T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-app-router-server-components-vs-client-components-practical-guide`,
  },
  {
    slug: "nextjs-server-actions-forms-without-api-routes",
    title: "Next.js Server Actions: Build Forms Without Writing API Routes",
    description:
      "Learn Next.js Server Actions with a complete form example: validation, pending state, error handling, and revalidatePath — no separate API route needed.",
    date: "2026-12-13T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-server-actions-forms-without-api-routes`,
  },
  {
    slug: "nextjs-data-fetching-server-components-fetch-caching-streaming",
    title:
      "Next.js Data Fetching in Server Components: fetch, Caching and Streaming Explained",
    description:
      "Learn Next.js data fetching in Server Components: typed fetch, caching choices, parallel requests, Suspense streaming, and error handling.",
    date: "2026-12-14T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-data-fetching-server-components-fetch-caching-streaming`,
  },
  {
    slug: "nextjs-route-handlers-build-api-endpoints-app-router",
    title:
      "Next.js Route Handlers: Build API Endpoints in the App Router",
    description:
      "Learn Next.js Route Handlers: build typed API endpoints with GET and POST, dynamic params, validation, status codes, and secure error handling.",
    date: "2026-12-15T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-route-handlers-build-api-endpoints-app-router`,
  },
  {
    slug: "nextjs-proxy-formerly-middleware-protect-routes-redirects",
    title:
      "Next.js Proxy (Formerly Middleware): Protect Routes, Redirects and Headers",
    description:
      "Learn Next.js 16 Proxy (formerly Middleware): protect routes with optimistic auth checks, redirects, rewrites, headers, and matcher config.",
    date: "2026-12-16T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-proxy-formerly-middleware-protect-routes-redirects`,
  },
  {
    slug: "nextjs-metadata-api-seo-open-graph-dynamic-metadata",
    title:
      "Next.js Metadata API: SEO, Open Graph and Dynamic Metadata",
    description:
      "Learn the Next.js Metadata API: static metadata, generateMetadata, title templates, Open Graph images, canonical URLs, sitemap and robots.",
    date: "2026-12-17T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-metadata-api-seo-open-graph-dynamic-metadata`,
  },
  {
    slug: "nextjs-loading-error-and-not-found-ui",
    title: "Next.js Loading, Error and Not-Found UI: loading.tsx, error.tsx and not-found.tsx",
    description: "Learn Next.js loading.tsx, error.tsx and not-found.tsx: Suspense skeletons, error boundaries with retry, global-error and proper 404 handling.",
    date: "2026-12-18T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-loading-error-and-not-found-ui`,
  },
  {
    slug: "next-js-image-optimization-faster-pages-easily",
    title: "Next.js Image Optimization: Faster Pages Easily",
    description: "Learn next/image sizing, priority loading, blur placeholders and responsive sizes in Next.js with practical code for faster pages.",
    date: "2026-12-18T06:00:00Z",
    url: `${siteConfig.blogUrl}/next-js-image-optimization-faster-pages-easily`,
  },
  {
    slug: "nextjs-dynamic-routes-params-searchparams-generatestaticparams",
    title:
      "Next.js Dynamic Routes: params, searchParams and generateStaticParams Explained",
    description:
      "Learn Next.js dynamic routes: await params and searchParams, catch-all segments, generateStaticParams, dynamicParams and notFound for unknown slugs.",
    date: "2026-12-19T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-dynamic-routes-params-searchparams-generatestaticparams`,
  },
  {
    slug: "nextjs-layouts-vs-templates-nested-layouts-route-groups",
    title:
      "Next.js Layouts vs Templates: Nested Layouts and Route Groups Explained",
    description:
      "Learn Next.js layouts vs templates: nested layout.tsx, route groups, multiple root layouts, state preservation and when a template should remount.",
    date: "2026-12-20T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-layouts-vs-templates-nested-layouts-route-groups`,
  },
  {
    slug: "nextjs-parallel-routes-intercepting-routes-modals",
    title:
      "Next.js Parallel Routes and Intercepting Routes: Modals With Real URLs",
    description:
      "Learn Next.js parallel routes (@slots, default.tsx) and intercepting routes ((.)photo) to build shareable modals and split dashboards step by step.",
    date: "2026-12-21T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-parallel-routes-intercepting-routes-modals`,
  },
  {
    slug: "nextjs-caching-revalidation-revalidatepath-revalidatetag-updatetag",
    title:
      "Next.js Caching and Revalidation: revalidatePath, revalidateTag and updateTag Explained",
    description:
      "Learn Next.js caching and revalidation with revalidatePath, revalidateTag and updateTag, plus time-based ISR and CMS webhook examples.",
    date: "2026-12-22T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-caching-revalidation-revalidatepath-revalidatetag-updatetag`,
  },
  {
    slug: "react-usememo-vs-usecallback-when-memoization-helps",
    title:
      "React useMemo vs useCallback: When Memoization Actually Helps (and When It Hurts)",
    description:
      "Learn when React useMemo and useCallback actually help: expensive calculations, stable references for effects and memoized children, and the cases where memoization only adds overhead.",
    date: "2026-12-23T06:00:00Z",
    url: `${siteConfig.blogUrl}/react-usememo-vs-usecallback-when-memoization-helps`,
  },
  {
    slug: "nextjs-forms-useactionstate-zod-validation-field-errors",
    title: "Next.js Forms With useActionState and Zod: Field Errors, Pending State and Server Validation",
    description: "Build Next.js forms with useActionState and Zod: server validation, per-field errors, pending state, and values preserved after a failed submit.",
    date: "2026-12-24T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-forms-useactionstate-zod-validation-field-errors`,
  },
  {
    slug: "nodejs-rest-api-express-typescript-validation-error-handling",
    title:
      "Build a Node.js REST API With Express and TypeScript: Routes, Validation and Error Handling",
    description:
      "Build a Node.js REST API with Express and TypeScript: typed routes, Zod validation, central error handling, and a folder structure that scales.",
    date: "2026-12-25T06:00:00Z",
    url: `${siteConfig.blogUrl}/nodejs-rest-api-express-typescript-validation-error-handling`,
  },
  {
    slug: "nextjs-postgresql-prisma-schema-migrations-queries",
    title: "PostgreSQL With Prisma in Next.js: Schema, Migrations and Type-Safe Queries",
    description: "Connect Next.js to PostgreSQL with Prisma 7: schema design, migrations, a safe client singleton, Server Component reads, and Server Action writes.",
    date: "2026-12-26T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-postgresql-prisma-schema-migrations-queries`,
  },
  {
    slug: "nextjs-authentication-patterns-sessions-cookies-route-protection",
    title: "Next.js Authentication Patterns: Sessions, Cookies and Route Protection",
    description: "Next.js authentication patterns explained: stateless vs database sessions, httpOnly cookies, Proxy checks, and authorization in a data access layer.",
    date: "2026-12-27T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-authentication-patterns-sessions-cookies-route-protection`,
  },
  {
    slug: "react-suspense-nextjs-streaming-patterns-faster-pages",
    title: "React Suspense in Next.js: Streaming Patterns for Faster Pages",
    description: "React Suspense streaming patterns in Next.js: granular boundaries, nested fallbacks, avoiding waterfalls, and pairing Suspense with error boundaries.",
    date: "2026-12-28T06:00:00Z",
    url: `${siteConfig.blogUrl}/react-suspense-nextjs-streaming-patterns-faster-pages`,
  },
  {
    slug: "nextjs-environment-variables-server-only-secrets-validation",
    title:
      "Next.js Environment Variables: Keep Secrets Server-Only and Validate Config Early",
    description:
      "Next.js environment variables explained: NEXT_PUBLIC_ vs server-only secrets, server-only package, Zod config validation, and deployment checklists.",
    date: "2026-12-29T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-environment-variables-server-only-secrets-validation`,
  },
  {
    slug: "nextjs-font-optimization-next-font-cls-core-web-vitals",
    title:
      "Next.js Font Optimization: next/font, Layout Shift and Core Web Vitals",
    description:
      "Next.js font optimization with next/font: self-hosted Google and local fonts, zero layout shift, subsets, preload, and Core Web Vitals gains.",
    date: "2026-12-30T06:00:00Z",
    url: `${siteConfig.blogUrl}/nextjs-font-optimization-next-font-cls-core-web-vitals`,
  },
  {
    slug: "react-useeffect-mistakes-when-you-do-not-need-an-effect",
    title: "React useEffect Mistakes: When You Don't Need an Effect",
    description: "React useEffect mistakes: derived state, event logic, data fetching, cleanup and dependencies — and when you do not need an effect at all.",
    date: "2026-12-31T06:00:00Z",
    url: `${siteConfig.blogUrl}/react-useeffect-mistakes-when-you-do-not-need-an-effect`,
  },
  {
    slug: "typescript-utility-types-pick-omit-record-partial",
    title:
      "TypeScript Utility Types in Real Projects: Pick, Omit, Record and Partial",
    description:
      "TypeScript utility types in real projects: use Pick, Omit, Record, Partial, Required and Readonly to derive safe types instead of duplicating interfaces.",
    date: "2027-01-01T06:00:00Z",
    url: `${siteConfig.blogUrl}/typescript-utility-types-pick-omit-record-partial`,
  },
  {
    slug: "nodejs-background-jobs-queues-patterns-keep-apis-fast",
    title:
      "Node.js Background Jobs and Queues: Patterns That Keep APIs Fast",
    description:
      "Node.js background jobs and queues: producers, workers, retries, idempotency and dead-letter queues with a practical example that keeps APIs fast.",
    date: "2027-01-02T06:00:00Z",
    url: `${siteConfig.blogUrl}/nodejs-background-jobs-queues-patterns-keep-apis-fast`,
  },
].sort((first, second) => Date.parse(second.date) - Date.parse(first.date));
