// src/components/ProductsPage/Catalog.js
import aboutProducts from "../../assets/about-hero.jpg";
import Computersys from "../../assets/computersys.jpg";
import cctv from "../../assets/cctv.jpg";
import biometric from "../../assets/hrattendence.jpg";
import networkrack from "../../assets/routers.jpg";
import switches from "../../assets/networkswitch.jpg";
import encoder from "../../assets/encoder.jpg";
import decoder from "../../assets/decoder.jpg";
import modulator from "../../assets/modulator.webp";
import ottbox from "../../assets/ottbox.jpg";

// Category-first structure
export const CATALOG = {
  networking: {
    group: "Networking Hardware",
    blurb: "Routers, switches, and reliable compute to power your network.",
    items: [
      {
        key: "computer-systems",
        title: "Computer Systems",
        img: Computersys,
        desc:
          "Business desktops, mini PCs, and workstations tuned for stability and performance.",
      },
    ],
  },

  security: {
    group: "Security & Surveillance",
    blurb: "Complete surveillance and attendance solutions.",
    items: [
      {
        key: "cctv",
        title: "CCTV Systems",
        img: cctv,
        desc:
          "IP/analog cameras, NVR/DVR systems, and secure remote monitoring solutions for total visibility.",
      },
      {
        key: "biometrics",
        title: "Biometric Attendance",
        img: biometric,
        desc:
          "Smart fingerprint and facial recognition systems integrated with HR and payroll platforms.",
      },
    ],
  },

  enterprise: {
    group: "Enterprise Hardware",
    blurb: "Scalable infrastructure for growing organizations.",
    items: [
      {
        key: "networks",
        title: "Routers",
        img: networkrack,
        desc:
          "High-performance routers enabling secure, reliable, and fast data routing across complex enterprise networks.",
      },
      {
        key: "switches",
        title: "Managed Switches",
        img: switches,
        desc:
          "Layer 2/3 managed switches ensuring secure, segmented, and high-throughput network operations.",
      },
    ],
  },

  broadcasting: {
    group: "Broadcasting Equipments",
    blurb: "Professional-grade broadcasting systems for digital and OTT streaming.",
    items: [
      {
        key: "encoder",
        title: "Encoder",
        img: encoder,
        desc:
          "High-efficiency video encoders that compress and transmit live or recorded content in real time with minimal latency.",
      },
      {
        key: "decoder",
        title: "Decoder",
        img: decoder,
        desc:
          "Reliable decoders that convert encoded video streams back into viewable formats for playback or distribution.",
      },
      {
        key: "modulator",
        title: "Modulator",
        img: modulator,
        desc:
          "Digital modulators supporting DVB, ATSC, and ISDB-T standards for seamless broadcast signal transmission.",
      },
      {
        key: "ott-box",
        title: "OTT Box",
        img: ottbox,
        desc:
          "Compact OTT streaming boxes that deliver on-demand and live streaming experiences to end users with superior quality.",
      },
    ],
  },
};

/** Find a specific item by group + key and return section, item, others */
export function findItem(group, key) {
  const g = String(group || "").toLowerCase();
  const k = String(key || "").toLowerCase();
  const section = CATALOG[g];
  if (!section) return { section: null, item: null, others: [] };

  const item = section.items.find((it) => it.key.toLowerCase() === k) || null;
  const others = section.items.filter((it) => it !== item);
  return { section, item, others };
}
