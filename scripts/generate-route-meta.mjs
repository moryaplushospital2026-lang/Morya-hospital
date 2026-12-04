import fs from "node:fs/promises";
import path from "node:path";
import {
  allDepartmentSeoKeywords,
  getDepartmentSeoKeywords,
  hospitalSeoKeywords,
} from "../src/data/seo.js";

const siteUrl = "https://moryaplushospital.com";
const siteName = "Morya Plus Hospital";
const distDir = path.resolve("dist");
const baseHtml = await fs.readFile(path.join(distDir, "index.html"), "utf8");
const sitemap = await fs.readFile(path.join(distDir, "sitemap.xml"), "utf8");
const routes = [...sitemap.matchAll(/<loc>https:\/\/moryaplushospital\.com([^<]*)<\/loc>/g)].map(
  (match) => match[1] || "/",
);

const pageMeta = {
  "/": {
    title: "Morya Plus Hospital Kunjirwadi Pune | 24x7 Emergency & Multispeciality Care",
    description:
      "Morya Plus Multispeciality Hospital provides advanced, patient-centered healthcare in Kunjirwadi, Pune with 24/7 emergency care.",
  },
  "/about": {
    title: `About | ${siteName}`,
    description: `Learn about ${siteName}, its care team, facilities, and commitment to patients in Kunjirwadi, Pune.`,
  },
  "/appointment": {
    title: `Book Appointment | ${siteName}`,
    description: `Request an appointment with ${siteName} in Kunjirwadi, Pune.`,
  },
  "/blog": {
    title: `Health Blog | ${siteName}`,
    description: `Hospital news and practical health information from ${siteName}.`,
  },
  "/contact": {
    title: `Contact | ${siteName}`,
    description: `Contact ${siteName} for appointments, directions, reception, and 24/7 emergency support.`,
  },
  "/departments": {
    title: `Medical Departments | ${siteName}`,
    description: `Explore medical departments and specialist services at ${siteName}.`,
    keywords: allDepartmentSeoKeywords,
  },
  "/doctors": {
    title: `Doctors | ${siteName}`,
    description: `Meet the doctors and specialists serving patients at ${siteName}.`,
  },
  "/facilities": {
    title: `Hospital Facilities | ${siteName}`,
    description: `Explore emergency, ICU, diagnostic, surgical, pharmacy, and inpatient facilities at ${siteName}.`,
  },
  "/gallery": {
    title: `Hospital Gallery | ${siteName}`,
    description: `View the facilities and care environment at ${siteName}.`,
  },
  "/insurance-partners": {
    title: `Insurance & Cashless Partners | ${siteName}`,
    description: `View insurance and cashless-care partners supported by ${siteName}.`,
  },
  "/privacy": {
    title: `Privacy Notice | ${siteName}`,
    description: `Learn how ${siteName} handles information submitted through this website.`,
  },
};

function titleCase(slug) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function metadataFor(route) {
  if (pageMeta[route]) return pageMeta[route];
  const name = titleCase(route.split("/").filter(Boolean).at(-1) || "Hospital");
  if (route.startsWith("/blog/")) {
    return {
      title: `${name} | ${siteName}`,
      description: `${name}: health information from ${siteName}.`,
    };
  }
  return {
    title: `${name} Department | ${siteName}`,
    description: `Learn about ${name} services at ${siteName}.`,
    keywords: route.startsWith("/departments/")
      ? getDepartmentSeoKeywords(route.split("/").at(-1), name)
      : hospitalSeoKeywords,
  };
}

function replaceMeta(html, route, meta, robots = "index, follow, max-image-preview:large") {
  const canonical = `${siteUrl}${route === "/" ? "/" : route}`;
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${meta.title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/, `$1${meta.description}$2`)
    .replace(
      /(<meta\s+name="keywords"\s+content=")[^"]*("\s*\/?>)/,
      `$1${meta.keywords || hospitalSeoKeywords}$2`,
    )
    .replace(/(<meta\s+name="robots"\s+content=")[^"]*("\s*\/?>)/, `$1${robots}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/, `$1${canonical}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/, `$1${meta.title}$2`)
    .replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/,
      `$1${meta.description}$2`,
    )
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/?>)/, `$1${canonical}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/?>)/, `$1${meta.title}$2`)
    .replace(
      /(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/,
      `$1${meta.description}$2`,
    );
}

for (const route of routes) {
  if (route === "/") continue;
  const outputDirectory = path.join(distDir, route.slice(1));
  await fs.mkdir(outputDirectory, { recursive: true });
  await fs.writeFile(
    path.join(outputDirectory, "index.html"),
    replaceMeta(baseHtml, route, metadataFor(route)),
  );
}

await fs.writeFile(
  path.join(distDir, "404.html"),
  replaceMeta(
    baseHtml,
    "/404",
    {
      title: `Page Not Found | ${siteName}`,
      description: "The requested page could not be found.",
    },
    "noindex, nofollow",
  ),
);

console.log(`Generated route metadata for ${routes.length} public URLs.`);
