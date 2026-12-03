// src/data/catalogRegistry.js
// Central registry that merges Products, Services, and Web Solutions
// into a single, queryable structure with route helpers.

// ===== Imports (adjust paths if needed) =====
import { CATALOG as PRODUCT_CATALOG } from "../components/ProductsPage/Catalog";        // products
import { SERVICES } from "../components/Servicespage/Catalog";                          // services
import { WEBSOLUTIONS } from "../components/Websolutions/WebSolutions.catalog";         // web solutions

// ===== Normalizers (wrap flat arrays into grouped catalogs) =====
function normalizeServices() {
  // Your Services detail route is /services/:key
  return {
    services: {
      group: "Services",
      blurb:
        "Plan, deploy, and support complete solutions—software, networks, and devices—so your operations stay fast, visible, and secure.",
      items: SERVICES.map(s => ({
        key: s.key,
        title: s.title,
        desc: s.desc,
        img: s.img,
      })),
    },
  };
}

function normalizeWebSolutions() {
  // We'll list web solutions under a single group "web"
  // Detail route is /websolutions/:key
  return {
    web: {
      group: "Web Solutions",
      blurb:
        "Modern web solutions built for speed, clean UX, and measurable growth—websites, hosting, and SEO.",
      items: WEBSOLUTIONS.map(w => ({
        key: w.key,
        title: w.title,
        desc: w.desc,
        img: w.img,
      })),
    },
  };
}

// ===== Registry =====
// Each family has:
// - groups: { [groupKey]: { group, blurb?, items[] } }
// - detailBase: base route for details (/<family>)
// - listBase: base route for listing landing pages (optional, if you use one)
export const CATALOG_REGISTRY = {
  // PRODUCTS → /products/:group (list), /products/:group/:key (detail)
  products: {
    groups: PRODUCT_CATALOG,       // already grouped as { hardware: {...}, software: {...} }
    detailBase: "/products",
    listBase: "/productpage",      // your landing page for products
  },

  // SERVICES → /services/:key (detail); list page = /servicespage
  services: {
    groups: normalizeServices(),   // single group "services"
    detailBase: "/services",
    listBase: "/servicespage",
  },

  // WEB SOLUTIONS → /websolutions/web (list), /websolutions/:key (detail); landing = /websolutionspage
  websolutions: {
    groups: normalizeWebSolutions(), // single group "web"
    detailBase: "/websolutions",
    listBase: "/websolutionspage",
  },
};

// ===== Helpers =====

/** Get a full family by key ("products" | "services" | "websolutions") */
export function getFamily(familyKey) {
  return CATALOG_REGISTRY[familyKey] || null;
}

/** Get a section/group object by (familyKey, groupKey) */
export function getSection(familyKey, groupKey) {
  const fam = getFamily(familyKey);
  if (!fam) return null;
  return fam.groups?.[groupKey] || null;
}

/** Find a single item by (familyKey, groupKey, itemKey) */
export function getItem(familyKey, groupKey, itemKey) {
  const section = getSection(familyKey, groupKey);
  if (!section) return null;
  return section.items.find(i => i.key === itemKey) || null;
}

/** Build a detail path for an item */
export function buildDetailPath(familyKey, groupKey, itemKey) {
  const fam = getFamily(familyKey);
  if (!fam) return "/";
  // PRODUCTS detail uses /products/:group/:key
  if (familyKey === "products") {
    return `${fam.detailBase}/${groupKey}/${itemKey}`;
  }
  // SERVICES detail uses /services/:key
  if (familyKey === "services") {
    return `${fam.detailBase}/${itemKey}`;
  }
  // WEB SOLUTIONS detail uses /websolutions/:key
  if (familyKey === "websolutions") {
    return `${fam.detailBase}/${itemKey}`;
  }
  return "/";
}

/** Build a list path for a group */
export function buildGroupListPath(familyKey, groupKey) {
  const fam = getFamily(familyKey);
  if (!fam) return "/";
  // PRODUCTS list uses /products/:group (you also have /productpage as landing)
  if (familyKey === "products") {
    return `${fam.detailBase}/${groupKey}`;
  }
  // WEB SOLUTIONS list uses /websolutions/:group (we use group "web")
  if (familyKey === "websolutions") {
    return `${fam.detailBase}/${groupKey}`;
  }
  // SERVICES: your list page is a single landing (/servicespage), no per-group list route
  if (familyKey === "services") {
    return fam.listBase || "/servicespage";
  }
  return "/";
}

/** Flatten all links (useful for menus/footers/sitemaps) */
export function listAllLinks() {
  const out = [];

  // PRODUCTS
  {
    const fam = CATALOG_REGISTRY.products;
    for (const [groupKey, section] of Object.entries(fam.groups)) {
      out.push({
        label: section.group,
        to: buildGroupListPath("products", groupKey),
        family: "products",
        group: groupKey,
        type: "group",
      });
      section.items.forEach(item => {
        out.push({
          label: item.title,
          to: buildDetailPath("products", groupKey, item.key),
          family: "products",
          group: groupKey,
          key: item.key,
          type: "item",
        });
      });
    }
  }

  // SERVICES
  {
    const fam = CATALOG_REGISTRY.services;
    const groupKey = Object.keys(fam.groups)[0]; // "services"
    const section = fam.groups[groupKey];
    out.push({
      label: section.group,
      to: fam.listBase || "/servicespage",
      family: "services",
      group: groupKey,
      type: "group",
    });
    section.items.forEach(item => {
      out.push({
        label: item.title,
        to: buildDetailPath("services", groupKey, item.key),
        family: "services",
        group: groupKey,
        key: item.key,
        type: "item",
      });
    });
  }

  // WEB SOLUTIONS
  {
    const fam = CATALOG_REGISTRY.websolutions;
    const groupKey = Object.keys(fam.groups)[0]; // "web"
    const section = fam.groups[groupKey];
    out.push({
      label: section.group,
      to: buildGroupListPath("websolutions", groupKey), // /websolutions/web
      family: "websolutions",
      group: groupKey,
      type: "group",
    });
    section.items.forEach(item => {
      out.push({
        label: item.title,
        to: buildDetailPath("websolutions", groupKey, item.key),
        family: "websolutions",
        group: groupKey,
        key: item.key,
        type: "item",
      });
    });
  }

  return out;
}
