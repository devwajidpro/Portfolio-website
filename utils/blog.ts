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
}
].sort((first, second) => Date.parse(second.date) - Date.parse(first.date));
