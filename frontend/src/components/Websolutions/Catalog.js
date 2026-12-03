// Shared static catalog for Web Solutions (list + detail pages)
import bannerWeb from "../../assets/about-hero.jpg";

// Replace these with your actual images when ready
import imgWebsite from "../../assets/website-dev.jpg";
import imgDomain from "../../assets/domain-hosting.jpg";
import imgSeo from "../../assets/seo.jpg";

export const WEBSOLUTIONS = [
  {
    key: "website-development",
    title: "Website Development",
    desc:
      "Fast, secure, SEO-ready websites with clean UX, CMS integration, analytics, and performance best practices.",
    img: imgWebsite || bannerWeb,
  },
  {
    key: "domain-hosting",
    title: "Domain & Hosting",
    desc:
      "Domain registration, DNS, SSL/TLS, business email, backups, uptime monitoring, and scalable hosting plans.",
    img: imgDomain || bannerWeb,
  },
  {
    key: "seo-digital-marketing",
    title: "SEO & Digital Marketing",
    desc:
      "Technical SEO, content strategy, on-page/off-page optimization, and paid/social campaigns with ROAS tracking.",
    img: imgSeo || bannerWeb,
  },
];

export function findWebSolution(key) {
  const item = WEBSOLUTIONS.find((w) => w.key === key) || null;
  const others = WEBSOLUTIONS.filter((w) => w.key !== key);
  return { item, others };
}
