// Shared static services catalog for list + detail pages
import aboutServices from "../../assets/about-hero.jpg";

import imgAir from "../../assets/cabling.jpeg";        // placeholder
import imgRail from "../../assets/office.jpg";         // placeholder
 
import imgRack from "../../assets/networkrack.jpg";    // placeholder
import imgSwitch from "../../assets/networkswitch.jpg";// placeholder
import imgHome from "../../assets/homeautomation.jpg"; // ✅ new placeholder
import imgBroadcast from "../../assets/broadcastingsolution.jpg"; // ✅ new placeholder
import imgLand from "../../assets/hrattendence.jpg";

// FINAL KEYS used by navbar:
/*
  Services:
    networking-solutions
    security-systems
    software-development
    cloud-hosting
    it-consulting-support
    home-automation-media-storage
    broadcasting-solution
*/

export const SERVICES = [
  // ===== Services =====
  {
    key: "networking-solutions",
    title: "Networking Solutions",
    desc:
      "Design, deploy, and optimize LAN/WAN/WLAN: switching, routing, Wi-Fi 6/6E surveys, VLANs, QoS, and monitoring.",
    img: imgSwitch,
  },
  {
    key: "security-systems",
    title: "Security Systems",
    desc:
      "CCTV, access control, and surveillance integrations with centralized management, alerts, and retention policies.",
    img: imgLand,
  },
  {
    key: "software-development",
    title: "Software Development",
    desc:
      "Custom web and mobile apps, dashboards, and APIs aligned to your workflows with CI/CD pipelines and secure coding standards.",
    img: imgRail,
  },
  {
    key: "cloud-hosting",
    title: "Cloud & Hosting",
    desc:
      "Cloud migration, containerized workloads, managed hosting, automated backups, disaster recovery, and cost governance.",
    img: aboutServices,
  },
  {
    key: "it-consulting-support",
    title: "IT Consulting & Support",
    desc:
      "Assessments, technology roadmaps, security audits, and ongoing L1/L2/L3 support with SLAs tailored to your environment.",
    img: imgRack,
  },

  // ✅ New Services
  {
    key: "home-automation-media-storage",
    title: "Home Automation & Media Storage",
    desc:
      "Smart home systems integrating lighting, security, and entertainment — coupled with centralized media servers for seamless content access across all your devices.",
    img: imgHome,
  },
  {
    key: "broadcasting-solution",
    title: "Broadcasting Solution",
    desc:
      "End-to-end broadcasting infrastructure including encoders, decoders, and modulators designed for TV, OTT, and IP streaming environments — ensuring professional-grade transmission quality.",
    img: imgBroadcast,
  },
];

export function findService(key) {
  const item = SERVICES.find((s) => s.key === key) || null;
  const others = SERVICES.filter((s) => s.key !== key);
  return { item, others };
}
