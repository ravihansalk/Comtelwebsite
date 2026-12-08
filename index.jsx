import React, { useEffect, useRef, useState } from "react";

/**
 * Comtel NZ — homepage
 * -------------------------------------------------
 * Professional MSP / systems-integrator layout: utility top bar, sticky
 * header with large brand mark, hero with live "service status" panel,
 * partner marquee, numbered sections (who we serve / what we do / why us /
 * how we work), stats band, testimonial, CTA band and multi-column footer.
 *
 * Palette: Comtel blues (#1E5BFF, #2c56a8, #0A1B3F) + logo slate (#33495c)
 * and logo red (#cc3333) as the accent.
 *
 * Self-contained: all styles live in the CSS string below.
 */

const PHONE = "+64 274 738 706";
const PHONE_HREF = "tel:+64274738706";
const OFFICE_PHONE = "09 972 4227";
const OFFICE_PHONE_HREF = "tel:+6499724227";
const EMAIL = "info@comtelnz.co.nz";
const ADDRESS = "8/23 Springs Road, East Tamaki, Auckland 2013";

/* ---------- Icons (24px line icons) ---------- */
const ICONS = {
  server: (
    <>
      <rect x="3" y="3" width="18" height="7" rx="2" />
      <rect x="3" y="14" width="18" height="7" rx="2" />
      <path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z" />
    </>
  ),
  phone: (
    <>
      <path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </>
  ),
  camera: (
    <>
      <path d="M3 7l12-3 2 6-12 3z" />
      <path d="M17 8.5l4-1v5l-4-1" />
      <path d="M8 13l1 4H4" />
    </>
  ),
  key: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14.5v2.5" />
    </>
  ),
  network: (
    <>
      <rect x="9" y="3" width="6" height="5" rx="1" />
      <rect x="3" y="16" width="6" height="5" rx="1" />
      <rect x="15" y="16" width="6" height="5" rx="1" />
      <path d="M12 8v4M6 16v-4h12v4" />
    </>
  ),
  display: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4M10 8.5l4 1.5-4 1.5z" />
    </>
  ),
  headset: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="13" width="4" height="6" rx="1.5" />
      <rect x="17" y="13" width="4" height="6" rx="1.5" />
      <path d="M19 19a3 3 0 0 1-3 3h-3" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
};

function Icon({ name, size = 24, className = "" }) {
  return (
    <svg
      className={`cmt-icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

/* ---------- Brand mark ---------- */
function Logo({ variant = "dark" }) {
  return (
    <a href="#top" className={`cmt-logo cmt-logo--${variant}`} aria-label="Comtel NZ home">
      <svg className="cmt-logo__mark" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id={`cmtCore-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3E6FCB" />
            <stop offset="1" stopColor="#0A1B3F" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="22" fill={`url(#cmtCore-${variant})`} />
        <circle cx="32" cy="32" r="22" fill="none" stroke="#c9d3df" strokeWidth="2.5" />
        <path
          d="M40.5 25.5a11 11 0 1 0 0 13"
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <ellipse
          cx="32"
          cy="32"
          rx="30"
          ry="12"
          fill="none"
          stroke="#cc3333"
          strokeWidth="3.2"
          transform="rotate(-28 32 32)"
        />
      </svg>
      <span className="cmt-logo__text">
        <span className="cmt-logo__word">
          Comtel<span className="cmt-logo__nz">NZ</span>
        </span>
        <span className="cmt-logo__tagline">Global ICT Partner</span>
      </span>
    </a>
  );
}

/* ---------- Content ---------- */
const SERVICES = [
  {
    id: "managed-it",
    icon: "server",
    title: "Managed IT Services",
    body: "Proactive monitoring, maintenance and helpdesk support so your systems stay fast, patched and available.",
    items: ["Managed ICT Services", "Server & Infrastructure Management", "Backup & Disaster Recovery", "ICT Consultancy"],
  },
  {
    id: "cyber",
    icon: "shield",
    title: "Cybersecurity",
    body: "Layered protection for your users, devices and network, from next-gen firewalls to endpoint security.",
    items: ["Fortinet & Sophos Firewalls", "Endpoint Protection", "Email & Web Security", "Security Assessments"],
  },
  {
    id: "cloud",
    icon: "cloud",
    title: "Microsoft 365 & Cloud",
    body: "Migrate, manage and secure Microsoft 365 and cloud workloads with a team that knows your environment.",
    items: ["Microsoft 365 Management", "Cloud Migration", "Identity & Access", "Licensing Advice"],
  },
  {
    id: "voice",
    icon: "phone",
    title: "Business Communications",
    body: "Cloud and on-premise phone systems from Avaya, Cisco Webex, 3CX and Yeastar, with Yealink handsets.",
    items: ["Avaya Cloud & On-Premise", "Cisco Webex Calling", "3CX Cloud & On-Premise", "Yeastar & Yealink Solutions"],
  },
  {
    id: "cctv",
    icon: "camera",
    title: "CCTV & Surveillance",
    body: "IP surveillance designed, installed and maintained to protect your people and premises 24/7.",
    items: ["CCTV Installation", "IP Surveillance & NVR", "Remote & Mobile Viewing", "AI Video Analytics"],
  },
  {
    id: "access",
    icon: "key",
    title: "Access Control & Alarms",
    body: "Secure, auditable access for every door, with intelligent entry, intercom and alarm integration.",
    items: ["Access Control Systems", "Biometric Authentication", "Intercom & Door Entry", "Alarm Systems"],
  },
  {
    id: "data",
    icon: "network",
    title: "Data & Network Infrastructure",
    body: "Certified cabling, fibre, managed switching and enterprise Wi-Fi built for performance and room to grow.",
    items: ["Structured Cabling & Fibre", "Managed Switches", "Enterprise Wi-Fi", "Network Testing & Certification"],
  },
  {
    id: "av",
    icon: "display",
    title: "Audio Visual & Collaboration",
    body: "Meeting rooms and displays that simply work, so teams can connect and present with confidence.",
    items: ["Meeting Room Solutions", "Microsoft Teams & Zoom Rooms", "Interactive Displays", "Digital Signage"],
  },
];

/* Photo for each service card: [file, object-position]. Free Unsplash photos. */
const SERVICE_PHOTOS = {
  "managed-it": ["./images/photos/managed-it.jpg", "center 40%"],
  cyber: ["./images/photos/cyber.jpg", "center"],
  cloud: ["./images/photos/cloud.jpg", "center"],
  voice: ["./images/photos/voip.jpg", "center"],
  cctv: ["./images/photos/cctv-bullet.jpg", "center 42%"],
  access: ["./images/photos/access-keypad.jpg", "center 60%"],
  data: ["./images/photos/cabling-ethernet.jpg", "center 60%"],
  av: ["./images/photos/av-meeting.jpg", "center"],
};

const CABLING_POINTS = [
  "Structured cabling",
  "Fibre optic solutions",
  "Server cabinets & racks",
  "Network installation & certification",
  "Wi-Fi infrastructure & upgrades",
  "Network testing & support",
];

const VOICE_PLATFORMS = [
  {
    id: "avaya",
    name: "Avaya",
    logo: "./images/partner-avaya.png",
    tags: ["Cloud", "On-premise"],
    body: "Enterprise-grade business communications from Avaya, hosted in the cloud or installed on your premises.",
    points: ["Cloud or on-premise deployment", "Desk phones, softphones & mobile", "Upgrade from legacy PABX"],
  },
  {
    id: "webex",
    name: "Cisco Webex",
    logo: "./images/partner-cisco.png",
    wordmark: "Webex",
    tags: ["Cloud"],
    body: "Calling, meetings and messaging in one secure Cisco cloud platform for hybrid teams.",
    points: ["Webex Calling", "Webex Meetings & messaging", "Webex devices & meeting rooms"],
  },
  {
    id: "3cx",
    name: "3CX",
    logo: "./images/partner-3cx.png",
    tags: ["Cloud", "On-premise"],
    body: "A flexible software phone system with powerful apps, hosted for you or running on your own server.",
    points: ["Hosted or on-premise PBX", "Mobile, desktop & web apps", "SIP trunk integration"],
  },
  {
    id: "yeastar",
    name: "Yeastar",
    wordmark: "Yeastar",
    tags: ["Cloud", "On-premise"],
    body: "Easy-to-manage IP phone systems for small and growing businesses, in the cloud or on an appliance.",
    points: ["P-Series phone systems", "Cloud & appliance editions", "Linkus unified communications apps"],
  },
  {
    id: "yealink",
    name: "Yealink",
    logo: "./images/partner-yealink.png",
    tags: ["Devices"],
    body: "Reliable IP desk phones, DECT cordless handsets and video conferencing devices for every desk and room.",
    points: ["IP desk & DECT phones", "Headsets", "Video conferencing devices"],
  },
];

const NETWORK_CATEGORIES = [
  {
    id: "wireless",
    icon: "network",
    title: "Wireless",
    body: "Fast, secure Wi-Fi with full coverage across offices, warehouses, retail and multi-site businesses.",
    points: [
      "Wireless site surveys & heat mapping",
      "Wi-Fi 6 / 6E access point design & installation",
      "Secure staff and guest networks",
      "Point-to-point wireless links between buildings",
      "Cloud-managed Wi-Fi with central monitoring",
    ],
    brands: [
      { name: "Grandstream", logo: "./images/partner-grandstream.png" },
      { name: "Cisco", logo: "./images/partner-cisco.png" },
      { name: "Aruba" },
      { name: "Ubiquiti" },
    ],
  },
  {
    id: "firewall",
    icon: "shield",
    title: "Firewall",
    body: "Next-generation firewalls that protect your network, users and remote workers from modern threats.",
    points: [
      "Firewall supply, setup & policy configuration",
      "Secure VPN for remote staff and branch offices",
      "Web filtering, intrusion prevention & anti-malware",
      "SD-WAN and multi-site connectivity",
      "Firmware updates, licence renewals & monitoring",
    ],
    brands: [
      { name: "Fortinet / FortiGate", logo: "./images/partner-fortinet.png" },
      { name: "Sophos" },
    ],
  },
  {
    id: "switching",
    icon: "layers",
    title: "Managed Switches",
    body: "Reliable managed switching that powers and connects every device on your network.",
    points: [
      "Layer 2 & Layer 3 managed switches",
      "PoE / PoE+ for phones, cameras & access points",
      "VLAN design to separate voice, data & CCTV",
      "Network racks, patching & labelling",
      "Upgrades, replacements & ongoing support",
    ],
    brands: [
      { name: "Cisco", logo: "./images/partner-cisco.png" },
      { name: "HP", logo: "./images/partner-hpe.png" },
      { name: "Aruba" },
      { name: "Grandstream", logo: "./images/partner-grandstream.png" },
      { name: "Ubiquiti" },
      { name: "TP-Link" },
      { name: "D-Link" },
      { name: "Extreme Networks" },
    ],
  },
];

const SECURITY_TILES = [
  { area: "a", src: "./images/photos/cctv-poles.jpg", pos: "center 30%", label: "Multi-sensor & PTZ cameras", alt: "Pole-mounted multi-sensor and PTZ surveillance cameras" },
  { area: "b", src: "./images/photos/access.jpg", pos: "center 35%", label: "Access control installs", alt: "Engineer installing an access control reader beside a glass door" },
  { area: "c", src: "./images/photos/access-biometric.jpg", pos: "center", label: "Biometric entry", alt: "Glowing fingerprint on a biometric scanner" },
  { area: "d", src: "./images/photos/cctv.jpg", pos: "center", label: "IP surveillance", alt: "PTZ dome security camera on a wall bracket" },
];

const SECURITY_POINTS = [
  { icon: "camera", title: "CCTV & IP surveillance", items: ["CCTV installation", "IP surveillance systems & NVR", "Remote & mobile viewing", "AI video analytics"] },
  { icon: "key", title: "Access control & smart security", items: ["Access control systems", "Biometric authentication", "Smart door entry & intercom", "Visitor management & alarms"] },
];

const AUDIENCE = [
  {
    title: "As your IT department",
    body: "No in-house IT? We become your technology team: support, security, infrastructure and planning.",
  },
  {
    title: "Alongside your IT team",
    body: "Extra hands and specialist skills for busy internal teams, from projects to after-hours cover.",
  },
  {
    title: "For new sites & fit-outs",
    body: "Cabling, networks, voice, CCTV and access control delivered together, on one schedule.",
  },
  {
    title: "For growing businesses",
    body: "Scalable systems and predictable managed services that keep pace as you add people and sites.",
  },
];

const REASONS = [
  {
    title: "Integrated solutions",
    body: "Data, voice, security, IT and AV expertise under one roof: one partner, one point of accountability.",
  },
  {
    title: "Service oriented",
    body: "We pride ourselves on exceeding expectations, on site or remotely, every time you call.",
  },
  {
    title: "Rapid 24/7 response",
    body: "When something breaks, you reach engineers who can fix it, not a ticket queue.",
  },
  {
    title: "No hidden costs",
    body: "Regular, reliable managed services with clear pricing, so IT spend stays predictable.",
  },
];

const PROCESS = [
  { title: "Consult", body: "We listen, audit what you have and understand where your business is heading." },
  { title: "Design", body: "A clear, vendor-backed solution and proposal, with no jargon and no surprises." },
  { title: "Deploy", body: "Certified engineers install, configure and test, with minimal disruption." },
  { title: "Support", body: "Ongoing monitoring, maintenance and 24/7 rapid-response support." },
];

const STATS = [
  { value: "24/7", label: "Rapid-response support" },
  { value: "8", label: "Integrated service areas" },
  { value: "24+", label: "Technology partners" },
  { value: "1", label: "Partner for everything" },
];

const BRANDS = [
  { name: "Microsoft", logo: "./images/partner-microsoft.png" },
  { name: "Cisco", logo: "./images/partner-cisco.png" },
  { name: "Fortinet", logo: "./images/partner-fortinet.png" },
  { name: "HPE", logo: "./images/partner-hpe.png" },
  { name: "Dell Technologies", logo: "./images/partner-dell.png" },
  { name: "Lenovo", logo: "./images/partner-lenovo.png" },
  { name: "Apple", logo: "./images/partner-apple.png" },
  { name: "Avaya", logo: "./images/partner-avaya.png" },
  { name: "3CX", logo: "./images/partner-3cx.png" },
  { name: "Yealink", logo: "./images/partner-yealink.png" },
  { name: "Grandstream", logo: "./images/partner-grandstream.png" },
  { name: "iPECS", logo: "./images/partner-ipecs.png" },
  { name: "Hikvision", logo: "./images/partner-hikvision.png" },
  { name: "Dahua Technology", logo: "./images/partner-dahua.png" },
  { name: "Axis Communications", logo: "./images/partner-axis.png" },
  { name: "Milestone", logo: "./images/partner-milestone.png" },
  { name: "Irisity", logo: "./images/partner-irisity.png" },
  { name: "IQSIGHT", logo: "./images/partner-iqsight.png" },
  { name: "Inner Range", logo: "./images/partner-innerrange.png" },
  { name: "Inovonics", logo: "./images/partner-inovonics.png" },
  { name: "Fargo", logo: "./images/partner-fargo.png" },
  { name: "Legrand", logo: "./images/partner-legrand.png" },
  { name: "Lifesize", logo: "./images/partner-lifesize.png" },
  { name: "Northern", logo: "./images/partner-northern.png" },
];

const STATUS_ROWS = [
  { icon: "server", label: "Managed IT & Servers" },
  { icon: "shield", label: "Cybersecurity" },
  { icon: "phone", label: "Voice & Communications" },
  { icon: "camera", label: "CCTV & Surveillance" },
  { icon: "key", label: "Access Control" },
];

/* ---------- Helpers ---------- */
function useOnScreen(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

function Reveal({ children, className = "", as: Tag = "div", delay = 0, id }) {
  const ref = useRef(null);
  const visible = useOnScreen(ref);
  return (
    <Tag
      ref={ref}
      id={id}
      className={`cmt-reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/* Animated hero background: falling digital numbers + travelling signal pulses */
function HeroFx() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GLYPHS = "0123456789010110ABCDEF";
    const FONT = 15;
    let w = 0, h = 0, dpr = 1, cols = [], signals = [], raf = 0, last = 0, visible = true;

    const rand = (a, b) => a + Math.random() * (b - a);

    function setup() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const n = Math.ceil(w / (FONT * 1.6));
      cols = Array.from({ length: n }, (_, i) => ({
        x: i * FONT * 1.6 + rand(-3, 3),
        y: rand(-h, h),
        speed: rand(28, 85),
        len: Math.floor(rand(6, 18)),
        chars: Array.from({ length: 20 }, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]),
        alpha: rand(0.25, 0.9),
      }));

      // Signal lines: horizontal "circuit" traces with 90° steps
      const lines = Math.max(5, Math.round(h / 110));
      signals = Array.from({ length: lines }, (_, i) => {
        const y0 = (h / (lines + 1)) * (i + 1) + rand(-20, 20);
        const pts = [[0, y0]];
        let x = 0, y = y0;
        while (x < w) {
          x += rand(120, 300);
          pts.push([x, y]);
          if (Math.random() < 0.55) {
            y += rand(-40, 40);
            x += 26;
            pts.push([x, y]);
          }
        }
        const segs = [];
        let total = 0;
        for (let k = 1; k < pts.length; k++) {
          const dx = pts[k][0] - pts[k - 1][0], dy = pts[k][1] - pts[k - 1][1];
          const l = Math.hypot(dx, dy);
          segs.push({ a: pts[k - 1], b: pts[k], l, start: total });
          total += l;
        }
        return {
          pts, segs, total,
          pulses: Array.from({ length: Math.random() < 0.5 ? 1 : 2 }, () => ({
            d: rand(0, total), speed: rand(140, 320), red: Math.random() < 0.25,
          })),
        };
      });
    }

    function pointAt(sig, d) {
      for (const s of sig.segs) {
        if (d <= s.start + s.l) {
          const t = (d - s.start) / s.l;
          return [s.a[0] + (s.b[0] - s.a[0]) * t, s.a[1] + (s.b[1] - s.a[1]) * t];
        }
      }
      return sig.pts[sig.pts.length - 1];
    }

    function draw(dt) {
      ctx.clearRect(0, 0, w, h);

      // Signal traces
      ctx.lineWidth = 1;
      for (const sig of signals) {
        ctx.strokeStyle = "rgba(143, 230, 250, 0.18)";
        ctx.beginPath();
        sig.pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
        for (const [x, y] of sig.pts) {
          ctx.fillStyle = "rgba(143, 230, 250, 0.35)";
          ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
        }
        for (const p of sig.pulses) {
          p.d += p.speed * dt;
          if (p.d > sig.total + 160) p.d = -rand(0, 400);
          const color = p.red ? "255, 120, 120" : "143, 230, 250";
          // comet tail
          for (let k = 0; k < 14; k++) {
            const d = p.d - k * 9;
            if (d < 0 || d > sig.total) continue;
            const [x, y] = pointAt(sig, d);
            ctx.fillStyle = `rgba(${color}, ${0.75 * (1 - k / 14)})`;
            ctx.beginPath();
            ctx.arc(x, y, 2.4 - k * 0.12, 0, Math.PI * 2);
            ctx.fill();
          }
          if (p.d >= 0 && p.d <= sig.total) {
            const [x, y] = pointAt(sig, p.d);
            const g = ctx.createRadialGradient(x, y, 0, x, y, 16);
            g.addColorStop(0, `rgba(${color}, 0.55)`);
            g.addColorStop(1, `rgba(${color}, 0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, 16, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Digital number rain
      ctx.font = `500 ${FONT}px "IBM Plex Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      for (const c of cols) {
        c.y += c.speed * dt;
        if (c.y - c.len * FONT > h) {
          c.y = rand(-200, 0);
          c.speed = rand(28, 85);
        }
        if (Math.random() < 0.04) c.chars[(Math.random() * c.chars.length) | 0] = GLYPHS[(Math.random() * GLYPHS.length) | 0];
        for (let k = 0; k < c.len; k++) {
          const y = c.y - k * FONT;
          if (y < -FONT || y > h + FONT) continue;
          const fade = 1 - k / c.len;
          ctx.fillStyle = k === 0
            ? `rgba(230, 250, 255, ${0.85 * c.alpha})`
            : `rgba(95, 214, 245, ${0.62 * fade * c.alpha})`;
          ctx.fillText(c.chars[k % c.chars.length], c.x, y);
        }
      }
    }

    function loop(t) {
      const dt = Math.min((t - last) / 1000 || 0, 0.05);
      last = t;
      if (visible) draw(dt);
      raf = requestAnimationFrame(loop);
    }

    setup();
    if (reduce) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => { setup(); if (reduce) draw(0); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas ref={ref} className="cmt-hero__fx" aria-hidden="true" />;
}

function SectionHead({ num, label, title, intro, light = false, center = false }) {
  return (
    <Reveal className={`cmt-head ${light ? "cmt-head--light" : ""} ${center ? "cmt-head--center" : ""}`}>
      <p className="cmt-eyebrow">
        <span className="cmt-eyebrow__num">{num}</span>
        <span className="cmt-eyebrow__sep" aria-hidden="true" />
        {label}
      </p>
      <h2 className="cmt-h2">{title}</h2>
      {intro && <p className="cmt-intro">{intro}</p>}
    </Reveal>
  );
}

/* ---------- Page ---------- */
export default function ComtelSite() {
  const [navOpen, setNavOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [dropHidden, setDropHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeNav = () => {
    setNavOpen(false);
    setSubOpen(false);
    setDropHidden(true);
    if (document.activeElement) document.activeElement.blur();
  };

  return (
    <div className="cmt-site">
      <style>{CSS}</style>

      {/* TOP BAR */}
      <div className="cmt-topbar">
        <div className="cmt-container cmt-topbar__inner">
          <span className="cmt-topbar__item">
            <Icon name="pin" size={15} /> {ADDRESS}
          </span>
          <div className="cmt-topbar__right">
            <a href={`mailto:${EMAIL}`} className="cmt-topbar__item">
              <Icon name="mail" size={15} /> {EMAIL}
            </a>
            <a href={OFFICE_PHONE_HREF} className="cmt-topbar__item">
              <Icon name="phone" size={15} /> {OFFICE_PHONE}
            </a>
            <a href={PHONE_HREF} className="cmt-topbar__item">
              <Icon name="phone" size={15} /> {PHONE}
            </a>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className={`cmt-nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="cmt-container cmt-nav__inner">
          <Logo />

          <nav className={`cmt-nav__links ${navOpen ? "is-open" : ""}`} aria-label="Primary">
            <div
              className={`cmt-nav__item cmt-nav__item--drop ${subOpen ? "is-sub-open" : ""} ${dropHidden ? "is-closed" : ""}`}
              onMouseLeave={() => setDropHidden(false)}
            >
              <a
                href="#services"
                className="cmt-nav__link"
                aria-haspopup="true"
                onClick={(e) => {
                  e.preventDefault();
                  setDropHidden(false);
                  setSubOpen((o) => !o);
                }}
              >
                Services <svg className="cmt-nav__chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </a>
              <button
                type="button"
                className="cmt-nav__subtoggle"
                aria-label="Show services"
                aria-expanded={subOpen}
                onClick={() => { setDropHidden(false); setSubOpen((o) => !o); }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              <div className="cmt-nav__dropdown">
                <div className="cmt-nav__dropgrid">
                  {SERVICES.map((s) => (
                    <a key={s.id} href={`#svc-${s.id}`} className="cmt-nav__subitem" onClick={closeNav}>
                      <span className="cmt-nav__subicon"><Icon name={s.icon} size={18} /></span>
                      <span>{s.title}</span>
                    </a>
                  ))}
                </div>
                <a href="#services" className="cmt-nav__suball" onClick={closeNav}>
                  View all services <Icon name="arrow" size={15} />
                </a>
              </div>
            </div>
            <a href="#why" className="cmt-nav__link" onClick={closeNav}>Why Us</a>
            <a href="#process" className="cmt-nav__link" onClick={closeNav}>How We Work</a>
            <a href="#contact" className="cmt-nav__link" onClick={closeNav}>Contact</a>
            <a href="#contact" onClick={closeNav} className="cmt-nav__mobile-cta">Book a free consult</a>
          </nav>

          <div className="cmt-nav__actions">
            <a href={PHONE_HREF} className="cmt-nav__phone">
              <span className="cmt-nav__phone-icon"><Icon name="headset" size={18} /></span>
              <span>
                <small>24/7 Support</small>
                {PHONE}
              </span>
            </a>
            <a href="#contact" className="cmt-btn cmt-btn--red">
              Book a consult <Icon name="arrow" size={16} />
            </a>
          </div>

          <button
            className={`cmt-nav__burger ${navOpen ? "is-open" : ""}`}
            aria-label="Toggle menu"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="cmt-hero">
        <div className="cmt-hero__photo" aria-hidden="true" />
        <div className="cmt-hero__grid-bg" aria-hidden="true" />
        <HeroFx />
        <div className="cmt-hero__glow" aria-hidden="true" />
        <div className="cmt-container cmt-hero__inner">
          <div className="cmt-hero__copy">
            <span className="cmt-hero__pill">
              <span className="cmt-hero__pill-dot" aria-hidden="true" />
              Auckland-based ICT &amp; security integrator
            </span>
            <h1 className="cmt-hero__title">
              We run, secure and connect the technology{" "}
              <span className="cmt-hero__accent">your business relies on.</span>
            </h1>
            <p className="cmt-hero__lead">
              From structured cabling and networks to managed IT, cybersecurity,
              voice, CCTV and access control, Comtel NZ designs, installs and
              supports every system your business runs on, under one roof.
            </p>
            <div className="cmt-hero__ctas">
              <a href="#contact" className="cmt-btn cmt-btn--red cmt-btn--lg">
                Book a free consult <Icon name="arrow" size={18} />
              </a>
              <a href="#services" className="cmt-btn cmt-btn--glass cmt-btn--lg">
                Explore our services
              </a>
            </div>
            <ul className="cmt-hero__ticks">
              <li><Icon name="check" size={16} /> 24/7 rapid response</li>
              <li><Icon name="check" size={16} /> Certified engineers</li>
              <li><Icon name="check" size={16} /> No hidden costs</li>
            </ul>
          </div>

          <div className="cmt-hero__visual" aria-hidden="true">
            <div className="cmt-panel">
              <div className="cmt-panel__head">
                <span className="cmt-panel__title">Service overview</span>
                <span className="cmt-panel__live"><i /> All systems operational</span>
              </div>
              <ul className="cmt-panel__rows">
                {STATUS_ROWS.map((r, i) => (
                  <li key={r.label} style={{ animationDelay: `${0.25 + i * 0.1}s` }}>
                    <span className="cmt-panel__icon"><Icon name={r.icon} size={18} /></span>
                    <span className="cmt-panel__label">{r.label}</span>
                    <span className="cmt-panel__bar"><span style={{ width: `${92 + (i % 3) * 3}%` }} /></span>
                    <span className="cmt-panel__ok">Monitored</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="cmt-float cmt-float--a">
              <span className="cmt-float__icon"><Icon name="headset" size={20} /></span>
              <span><strong>24/7</strong><small>Rapid-response support</small></span>
            </div>
            <div className="cmt-float cmt-float--b">
              <span className="cmt-float__icon cmt-float__icon--red"><Icon name="layers" size={20} /></span>
              <span><strong>One roof</strong><small>Data · Voice · Security · IT</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER MARQUEE */}
      <section className="cmt-strip" aria-label="Technology partners">
        <p className="cmt-strip__label">Certified across the platforms New Zealand businesses rely on</p>
        <div className="cmt-strip__viewport">
          <div className="cmt-strip__track">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <div className="cmt-strip__item" key={`${b.name}-${i}`} aria-hidden={i >= BRANDS.length}>
                <img src={b.logo} alt={i < BRANDS.length ? b.name : ""} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 WHO WE SERVE */}
      <section id="who" className="cmt-section">
        <div className="cmt-container">
          <div className="cmt-split-head">
            <SectionHead
              num="01"
              label="Who we serve"
              title="We fit around whatever you already have."
            />
            <Reveal className="cmt-split-head__aside">
              <p>
                Whether you need a complete technology partner or specialist
                depth on a single project, we slot in where we add the most value.
              </p>
              <a href="#process" className="cmt-link">How we work <Icon name="arrow" size={16} /></a>
            </Reveal>
          </div>

          <div className="cmt-numcards">
            {AUDIENCE.map((a, i) => (
              <Reveal key={a.title} className="cmt-numcard" delay={i * 80}>
                <span className="cmt-numcard__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE: CABLING & INFRASTRUCTURE */}
      <section className="cmt-feature">
        <div className="cmt-container cmt-feature__inner">
          <Reveal className="cmt-feature__media">
            <img
              className="cmt-feature__main"
              src="./images/photos/cabling-fibre.jpg"
              alt="Labelled fibre optic patch cables connected to network switch ports in a rack"
              loading="lazy"
            />
            <img
              className="cmt-feature__inset"
              src="./images/photos/managed-it.jpg"
              alt="Engineer working on server rack equipment"
              loading="lazy"
            />
            <div className="cmt-feature__badge">
              <span className="cmt-feature__badge-icon"><Icon name="network" size={22} /></span>
              <span><strong>Certified</strong><small>Cabling &amp; network installs</small></span>
            </div>
          </Reveal>

          <Reveal className="cmt-feature__copy">
            <p className="cmt-eyebrow">
              <span className="cmt-eyebrow__sep" aria-hidden="true" />
              Data &amp; network infrastructure
            </p>
            <h2 className="cmt-h2">Clean cabling. Reliable networks. Built to last.</h2>
            <p className="cmt-intro">
              Every reliable system starts with the physical layer. Our engineers
              design, install, test and certify the cabling, fibre, racks and
              Wi-Fi your business depends on, neatly installed and fully documented.
            </p>
            <ul className="cmt-feature__list">
              {CABLING_POINTS.map((p) => (
                <li key={p}><span><Icon name="check" size={14} /></span>{p}</li>
              ))}
            </ul>
            <a href="#contact" className="cmt-btn cmt-btn--red cmt-btn--lg">
              Request a site survey <Icon name="arrow" size={18} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* 02 SERVICES */}
      <section id="services" className="cmt-section cmt-section--alt">
        <div className="cmt-container">
          <div className="cmt-split-head">
            <SectionHead
              num="02"
              label="What we do"
              title="One partner for your entire technology function."
            />
            <Reveal className="cmt-split-head__aside">
              <p>
                Eight integrated service areas, delivered by one accountable team,
                from the first cable run to round-the-clock support.
              </p>
              <a href="#contact" className="cmt-link">Discuss your project <Icon name="arrow" size={16} /></a>
            </Reveal>
          </div>

          <div className="cmt-services">
            {SERVICES.map((s, i) => (
              <Reveal key={s.id} id={`svc-${s.id}`} className="cmt-svc" delay={(i % 4) * 70}>
                <div className="cmt-svc__media">
                  <img
                    src={SERVICE_PHOTOS[s.id][0]}
                    alt={s.title}
                    loading="lazy"
                    style={{ objectPosition: SERVICE_PHOTOS[s.id][1] }}
                  />
                  <span className="cmt-svc__arrow"><Icon name="arrow" size={18} /></span>
                </div>
                <div className="cmt-svc__body">
                  <span className="cmt-svc__icon"><Icon name={s.icon} size={26} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}><Icon name="check" size={14} />{it}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="cmt-svc__link">
                    Enquire about this service <Icon name="arrow" size={15} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE: SECURITY (CCTV + ACCESS CONTROL) */}
      <section id="security" className="cmt-security">
        <div className="cmt-container cmt-security__inner">
          <Reveal className="cmt-security__copy">
            <p className="cmt-eyebrow">
              <span className="cmt-eyebrow__sep" aria-hidden="true" />
              Security &amp; surveillance
            </p>
            <h2 className="cmt-h2">Modern CCTV and access control, protecting your business 24/7.</h2>
            <p className="cmt-intro">
              From high-definition IP cameras with remote viewing to biometric
              and card-based door access, we design, install and maintain
              integrated security systems that keep the right people in and
              everyone else out.
            </p>
            <div className="cmt-security__cols">
              {SECURITY_POINTS.map((g) => (
                <div className="cmt-security__group" key={g.title}>
                  <h3><span><Icon name={g.icon} size={20} /></span>{g.title}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it}><Icon name="check" size={14} />{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a href="#contact" className="cmt-btn cmt-btn--red cmt-btn--lg">
              Get a security quote <Icon name="arrow" size={18} />
            </a>
          </Reveal>

          <Reveal className="cmt-security__mosaic">
            {SECURITY_TILES.map((t) => (
              <figure key={t.area} className="cmt-security__tile" style={{ gridArea: t.area }}>
                <img src={t.src} alt={t.alt} loading="lazy" style={{ objectPosition: t.pos }} />
                <figcaption>{t.label}</figcaption>
              </figure>
            ))}
            <div className="cmt-security__live">
              <i /> REC · Live monitoring
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURE: VOICE PLATFORMS */}
      <section id="voice" className="cmt-voice">
        <div className="cmt-container">
          <div className="cmt-split-head">
            <Reveal className="cmt-head">
              <p className="cmt-eyebrow">
                <span className="cmt-eyebrow__sep" aria-hidden="true" />
                Voice &amp; unified communications
              </p>
              <h2 className="cmt-h2">Business phone systems, in the cloud or on-premise.</h2>
            </Reveal>
            <Reveal className="cmt-split-head__aside">
              <p>
                We design, install and support voice solutions from the world's
                leading platforms, so you get the right fit for your team, your
                budget and your existing setup.
              </p>
              <a href="#contact" className="cmt-link">Talk to a voice specialist <Icon name="arrow" size={16} /></a>
            </Reveal>
          </div>

          <div className="cmt-voice__grid">
            {VOICE_PLATFORMS.map((v, i) => (
              <Reveal key={v.id} className="cmt-voice__card" delay={(i % 3) * 80}>
                <div className="cmt-voice__brand">
                  {v.logo && <img src={v.logo} alt={v.name} loading="lazy" />}
                  {v.wordmark && <span className="cmt-voice__wordmark">{v.wordmark}</span>}
                </div>
                <h3>{v.name}</h3>
                <div className="cmt-voice__tags">
                  {v.tags.map((t) => (
                    <span key={t} className={`cmt-voice__tag cmt-voice__tag--${t.toLowerCase().replace(/[^a-z]/g, "")}`}>{t}</span>
                  ))}
                </div>
                <p>{v.body}</p>
                <ul>
                  {v.points.map((p) => (
                    <li key={p}><Icon name="check" size={14} />{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}

            <Reveal className="cmt-voice__card cmt-voice__card--cta" delay={160}>
              <span className="cmt-voice__cta-icon"><Icon name="headset" size={26} /></span>
              <h3>Not sure which platform fits?</h3>
              <p>
                Tell us how your team works. We'll compare cloud and on-premise
                options and recommend the right system, with no obligation.
              </p>
              <a href="#contact" className="cmt-btn cmt-btn--red">
                Get voice advice <Icon name="arrow" size={16} />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FEATURE: NETWORK PLATFORMS */}
      <section id="network" className="cmt-netp">
        <div className="cmt-container">
          <div className="cmt-split-head">
            <Reveal className="cmt-head">
              <p className="cmt-eyebrow">
                <span className="cmt-eyebrow__sep" aria-hidden="true" />
                Networking &amp; security
              </p>
              <h2 className="cmt-h2">Wireless, firewalls and switching from brands you trust.</h2>
            </Reveal>
            <Reveal className="cmt-split-head__aside">
              <p>
                We supply, configure and support network equipment from leading
                vendors, choosing the right hardware for your site, users and budget.
              </p>
              <a href="#contact" className="cmt-link">Talk to a network specialist <Icon name="arrow" size={16} /></a>
            </Reveal>
          </div>

          <div className="cmt-netp__grid">
            {NETWORK_CATEGORIES.map((c, i) => (
              <Reveal key={c.id} className="cmt-netp__card" delay={i * 80}>
                <div className="cmt-netp__top">
                  <span className="cmt-netp__icon"><Icon name={c.icon} size={24} /></span>
                  <div>
                    <h3>{c.title}</h3>
                    <span className="cmt-netp__count">{c.brands.length} brands</span>
                  </div>
                </div>
                <p>{c.body}</p>
                <ul className="cmt-netp__points">
                  {c.points.map((p) => (
                    <li key={p}><Icon name="check" size={14} />{p}</li>
                  ))}
                </ul>
                <p className="cmt-netp__label">Brands we supply &amp; support</p>
                <ul className="cmt-netp__brands">
                  {c.brands.map((b) => (
                    <li key={b.name} className={b.logo ? "has-logo" : ""}>
                      {b.logo ? <img src={b.logo} alt={b.name} title={b.name} loading="lazy" /> : <span>{b.name}</span>}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 WHY */}
      <section id="why" className="cmt-section cmt-why">
        <div className="cmt-container">
          <SectionHead
            num="03"
            label="Why businesses call us"
            title="The reasons New Zealand businesses choose Comtel."
            light
          />

          <div className="cmt-why__grid">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} className="cmt-why__card" delay={i * 80}>
                <span className="cmt-why__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="cmt-stats">
            {STATS.map((s) => (
              <div className="cmt-stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 04 PROCESS + TESTIMONIAL */}
      <section id="process" className="cmt-section">
        <div className="cmt-container">
          <SectionHead
            num="04"
            label="How we work"
            title="Support that answers, not a ticket queue."
            intro="A simple, proven approach that takes you from first conversation to fully supported systems."
          />

          <ol className="cmt-process">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.title} className="cmt-step" delay={i * 90}>
                <span className="cmt-step__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="cmt-quote">
            <svg className="cmt-quote__mark" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M8 34c0-9 4-16 13-20l2 3c-5 3-7 6-7 10h6v13H8zm20 0c0-9 4-16 13-20l2 3c-5 3-7 6-7 10h6v13H28z" />
            </svg>
            <blockquote>
              You have always been there promptly, either on site or remotely,
              and all your staff have been unfailingly polite and helpful at all times.
            </blockquote>
            <div className="cmt-quote__cite">
              <span className="cmt-quote__avatar">V</span>
              <span>
                <strong>Vivek</strong>
                <small>Auckland Taxis</small>
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05 PARTNERS GRID */}
      <section id="partners" className="cmt-section cmt-section--alt">
        <div className="cmt-container">
          <SectionHead
            num="05"
            label="Technology partners"
            title="Backed by the world's leading technology brands."
            center
          />
          <Reveal className="cmt-brands">
            {BRANDS.map((b) => (
              <div className="cmt-brands__card" key={b.name}>
                <img src={b.logo} alt={b.name} loading="lazy" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section id="contact" className="cmt-cta">
        <div className="cmt-cta__photo" aria-hidden="true" />
        <HeroFx />
        <div className="cmt-container cmt-cta__inner">
          <div className="cmt-cta__top">
          <Reveal className="cmt-cta__copy">
            <p className="cmt-eyebrow cmt-eyebrow--light">Let's build something reliable</p>
            <h2 className="cmt-h2">
              Tell us what's breaking.<br />We'll bring the team.
            </h2>
            <p className="cmt-cta__lead">
              Book a free, no-obligation consultation and talk to an engineer about
              your network, security, communications or support needs.
            </p>
            <div className="cmt-hero__ctas">
              <a href={`mailto:${EMAIL}?subject=Free%20consultation%20request`} className="cmt-btn cmt-btn--red cmt-btn--lg">
                Book a free consult <Icon name="arrow" size={18} />
              </a>
              <a href={PHONE_HREF} className="cmt-btn cmt-btn--glass cmt-btn--lg">
                <Icon name="phone" size={18} /> {PHONE}
              </a>
            </div>
          </Reveal>

          <Reveal className="cmt-cta__visual">
            <figure className="cmt-cta__figure">
              <img
                src="./images/photos/contact-rack.jpg"
                alt="Modern blade servers glowing blue in a data centre server room"
                loading="lazy"
              />
              <span className="cmt-cta__scan" aria-hidden="true" />
            </figure>
            <div className="cmt-cta__tag cmt-cta__tag--top">
              <i /> Data centre &amp; server support
            </div>
            <div className="cmt-cta__tag cmt-cta__tag--bottom">
              <span className="cmt-cta__tag-icon"><Icon name="server" size={20} /></span>
              <span><strong>Engineers on call</strong><small>On site or remote, 24/7</small></span>
            </div>
          </Reveal>
          </div>

          <Reveal className="cmt-cta__cards">
            <a className="cmt-contact" href={`mailto:${EMAIL}`}>
              <span className="cmt-contact__icon"><Icon name="mail" size={22} /></span>
              <span><small>Email us</small>{EMAIL}</span>
            </a>
            <div className="cmt-contact">
              <span className="cmt-contact__icon"><Icon name="phone" size={22} /></span>
              <span>
                <small>Call us</small>
                <a className="cmt-contact__num" href={OFFICE_PHONE_HREF}>{OFFICE_PHONE} <em>Office</em></a>
                <a className="cmt-contact__num" href={PHONE_HREF}>{PHONE} <em>24/7 mobile</em></a>
              </span>
            </div>
            <div className="cmt-contact">
              <span className="cmt-contact__icon"><Icon name="pin" size={22} /></span>
              <span><small>Visit us</small>{ADDRESS}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="cmt-footer">
        <div className="cmt-container cmt-footer__top">
          <div className="cmt-footer__brand">
            <Logo variant="light" />
            <p>
              Helping New Zealand businesses stay connected, secure and productive
              with end-to-end ICT infrastructure solutions, from design and
              installation to ongoing support.
            </p>
            <a href="#contact" className="cmt-btn cmt-btn--red">
              Book a free consult <Icon name="arrow" size={16} />
            </a>
          </div>

          <div className="cmt-footer__col">
            <h4>Services</h4>
            <nav>
              {SERVICES.map((s) => (
                <a href="#services" key={s.id}>{s.title}</a>
              ))}
            </nav>
          </div>

          <div className="cmt-footer__col">
            <h4>Company</h4>
            <nav>
              <a href="#who">Who We Serve</a>
              <a href="#why">Why Comtel</a>
              <a href="#process">How We Work</a>
              <a href="#partners">Technology Partners</a>
              <a href="#contact">Contact Us</a>
            </nav>
          </div>

          <div className="cmt-footer__col">
            <h4>Get in touch</h4>
            <div className="cmt-footer__contact">
              <a href={`mailto:${EMAIL}`}><Icon name="mail" size={16} />{EMAIL}</a>
              <a href={OFFICE_PHONE_HREF}><Icon name="phone" size={16} />{OFFICE_PHONE} (Office)</a>
              <a href={PHONE_HREF}><Icon name="phone" size={16} />{PHONE} (24/7)</a>
              <span><Icon name="pin" size={16} />{ADDRESS}</span>
            </div>
          </div>
        </div>

        <div className="cmt-container cmt-footer__bottom">
          <p>© {new Date().getFullYear()} Comtel NZ Limited. All rights reserved.</p>
          <p>Proudly serving businesses across New Zealand</p>
        </div>
      </footer>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap');

.cmt-site {
  --navy: #0A1B3F;
  --navy-2: #0F2A5E;
  --blue: #1E5BFF;
  --blue-2: #2c56a8;
  --blue-3: #3E6FCB;
  --cyan: #5FD6F5;
  --red: #cc3333;
  --red-dark: #a82828;
  --slate: #33495c;
  --ink: #0b1220;
  --muted: #5b6678;
  --bg: #ffffff;
  --bg-alt: #f4f7fc;
  --line: rgba(11, 18, 32, 0.09);
  --radius: 18px;
  --shadow-sm: 0 2px 10px rgba(10, 27, 63, 0.05);
  --shadow-md: 0 14px 40px rgba(10, 27, 63, 0.10);
  --head: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;

  background: var(--bg);
  color: var(--ink);
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
}
.cmt-site *, .cmt-site *::before, .cmt-site *::after { box-sizing: border-box; }
.cmt-site img { max-width: 100%; display: block; }
.cmt-site a { color: inherit; }
html { scroll-behavior: smooth; scroll-padding-top: 116px; }
body { margin: 0; }

.cmt-container { max-width: 1240px; margin: 0 auto; padding: 0 28px; }
.cmt-icon { flex-shrink: 0; }

/* ---------- Buttons ---------- */
.cmt-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 9px;
  padding: 12px 22px; border-radius: 10px;
  font-family: var(--head); font-weight: 700; font-size: 14.5px;
  text-decoration: none; white-space: nowrap; border: 1px solid transparent;
  transition: transform .2s ease, box-shadow .2s ease, background .2s ease, border-color .2s ease;
}
.cmt-btn--lg { padding: 15px 26px; font-size: 15.5px; }
.cmt-btn:hover { transform: translateY(-2px); }
.cmt-btn--red { background: var(--red); color: #fff; box-shadow: 0 10px 24px rgba(204, 51, 51, .28); }
.cmt-btn--red:hover { background: var(--red-dark); box-shadow: 0 14px 30px rgba(204, 51, 51, .36); }
.cmt-btn--red .cmt-icon { transition: transform .2s ease; }
.cmt-btn--red:hover .cmt-icon { transform: translateX(3px); }
.cmt-btn--glass { color: #fff; background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.28); }
.cmt-btn--glass:hover { background: rgba(255,255,255,.16); }

.cmt-link {
  display: inline-flex; align-items: center; gap: 8px;
  color: var(--blue); font-family: var(--head); font-weight: 700; font-size: 15px; text-decoration: none;
}
.cmt-link .cmt-icon { transition: transform .2s ease; }
.cmt-link:hover .cmt-icon { transform: translateX(4px); }

/* ---------- Top bar ---------- */
.cmt-topbar { background: var(--navy); color: rgba(234,242,255,.82); font-size: 13px; }
.cmt-topbar__inner { display: flex; justify-content: space-between; align-items: center; height: 40px; gap: 20px; }
.cmt-topbar__right { display: flex; gap: 26px; }
.cmt-topbar__item { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; }
.cmt-topbar__item .cmt-icon { color: var(--cyan); }
a.cmt-topbar__item:hover { color: #fff; }

/* ---------- Header ---------- */
.cmt-nav {
  position: sticky; top: 0; z-index: 80;
  background: rgba(255,255,255,.96);
  backdrop-filter: saturate(160%) blur(10px);
  border-bottom: 1px solid var(--line);
  transition: box-shadow .25s ease;
}
.cmt-nav.is-scrolled { box-shadow: 0 8px 30px rgba(10,27,63,.08); }
.cmt-nav__inner { display: flex; align-items: center; justify-content: space-between; height: 92px; gap: 28px; }

.cmt-logo { display: inline-flex; align-items: center; gap: 14px; text-decoration: none; flex-shrink: 0; }
.cmt-logo__mark { width: 62px; height: 62px; overflow: visible; filter: drop-shadow(0 4px 10px rgba(10,27,63,.18)); }
.cmt-logo__text { display: flex; flex-direction: column; line-height: 1; }
.cmt-logo__word { font-family: var(--head); font-weight: 800; font-size: 32px; letter-spacing: -.02em; color: var(--slate); }
.cmt-logo__nz { color: var(--red); margin-left: 5px; }
.cmt-logo__tagline {
  font-size: 11px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase;
  color: var(--blue-2); margin-top: 7px;
}
.cmt-logo--light .cmt-logo__word { color: #fff; }
.cmt-logo--light .cmt-logo__tagline { color: var(--cyan); }

.cmt-nav__links { display: flex; align-items: center; gap: 34px; }
.cmt-nav__link {
  position: relative; color: var(--slate); text-decoration: none; white-space: nowrap;
  font-family: var(--head); font-weight: 600; font-size: 15px; padding: 6px 0;
}
.cmt-nav__link::after {
  content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px;
  background: var(--red); transform: scaleX(0); transform-origin: left; transition: transform .25s ease;
}
.cmt-nav__link { display: inline-flex; align-items: center; gap: 6px; }
.cmt-nav__link:hover, .cmt-nav__item--drop:hover > .cmt-nav__link { color: var(--blue); }
.cmt-nav__link:hover::after, .cmt-nav__item--drop:hover > .cmt-nav__link::after { transform: scaleX(1); }
.cmt-nav__chev { transition: transform .25s ease; }
.cmt-nav__item--drop:hover .cmt-nav__chev, .cmt-nav__item--drop:focus-within .cmt-nav__chev { transform: rotate(180deg); }
.cmt-nav__item { position: relative; }
.cmt-nav__subtoggle { display: none; }
.cmt-nav__dropdown {
  position: absolute; top: 100%; left: 50%; z-index: 90;
  width: 560px; padding: 18px; margin-top: 22px;
  background: #fff; border: 1px solid var(--line); border-radius: 16px;
  box-shadow: 0 24px 60px rgba(10,27,63,.18);
  opacity: 0; visibility: hidden; transform: translate(-50%, 10px);
  transition: opacity .22s ease, transform .22s ease, visibility .22s;
}
.cmt-nav__dropdown::before { content: ''; position: absolute; left: 0; right: 0; top: -24px; height: 24px; }
.cmt-nav__dropdown::after {
  content: ''; position: absolute; top: -7px; left: 50%; width: 12px; height: 12px;
  background: #fff; border-left: 1px solid var(--line); border-top: 1px solid var(--line);
  transform: translateX(-50%) rotate(45deg);
}
.cmt-nav__item--drop:hover .cmt-nav__dropdown,
.cmt-nav__item--drop:focus-within .cmt-nav__dropdown { opacity: 1; visibility: visible; transform: translate(-50%, 0); }
.cmt-nav__item--drop.is-closed .cmt-nav__dropdown { opacity: 0; visibility: hidden; transform: translate(-50%, 10px); }
.cmt-nav__dropgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }
.cmt-nav__subitem {
  display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 10px;
  text-decoration: none; color: var(--slate); font-family: var(--head); font-weight: 600; font-size: 14px; line-height: 1.25;
  transition: background .18s ease, color .18s ease;
}
.cmt-nav__subitem:hover { background: var(--bg-alt); color: var(--blue); }
.cmt-nav__subicon {
  width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; flex-shrink: 0;
  background: rgba(30,91,255,.08); color: var(--blue); transition: background .18s ease, color .18s ease;
}
.cmt-nav__subitem:hover .cmt-nav__subicon { background: var(--blue); color: #fff; }
.cmt-nav__suball {
  display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 12px; padding: 12px;
  border-top: 1px solid var(--line); text-decoration: none;
  font-family: var(--head); font-weight: 700; font-size: 14px; color: var(--red);
}
.cmt-nav__suball:hover { color: var(--red-dark); }
.cmt-nav__mobile-cta { display: none; }

.cmt-nav__actions { display: flex; align-items: center; gap: 20px; }
.cmt-nav__phone { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-family: var(--head); font-weight: 700; font-size: 15px; color: var(--navy); line-height: 1.15; white-space: nowrap; }
.cmt-nav__phone small { display: block; font-family: 'Inter', sans-serif; font-weight: 500; font-size: 11.5px; color: var(--muted); }
.cmt-nav__phone-icon {
  width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center;
  background: rgba(30,91,255,.08); color: var(--blue);
}
.cmt-nav__burger { display: none; flex-direction: column; gap: 5px; background: none; border: 0; cursor: pointer; padding: 8px; }
.cmt-nav__burger span { width: 24px; height: 2px; background: var(--navy); border-radius: 2px; transition: transform .25s ease, opacity .25s ease; }
.cmt-nav__burger.is-open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.cmt-nav__burger.is-open span:nth-child(2) { opacity: 0; }
.cmt-nav__burger.is-open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* ---------- Hero ---------- */
.cmt-hero {
  position: relative; overflow: hidden; color: #fff;
  background:
    radial-gradient(80% 70% at 85% 20%, rgba(95,214,245,.20), transparent 60%),
    radial-gradient(70% 80% at 0% 100%, rgba(30,91,255,.35), transparent 60%),
    linear-gradient(135deg, #3E6FCB 0%, #2c56a8 45%, #0F2A5E 100%);
}
.cmt-hero__photo, .cmt-cta__photo {
  position: absolute; inset: 0; pointer-events: none;
  background: url('./images/photos/hero-servers.jpg') center / cover no-repeat;
  mix-blend-mode: luminosity; opacity: .32;
}
.cmt-hero__photo {
  -webkit-mask-image: linear-gradient(90deg, rgba(0,0,0,.35) 0%, #000 55%);
  mask-image: linear-gradient(90deg, rgba(0,0,0,.35) 0%, #000 55%);
}
.cmt-hero__fx {
  position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
  -webkit-mask-image: linear-gradient(90deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,.55) 40%, #000 70%);
  mask-image: linear-gradient(90deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,.55) 40%, #000 70%);
}
.cmt-cta__photo {
  mix-blend-mode: normal; opacity: 1;
  background:
    linear-gradient(90deg, rgba(10,27,63,.94) 0%, rgba(10,27,63,.86) 50%, rgba(15,42,94,.4) 100%),
    linear-gradient(0deg, rgba(10,27,63,.85) 0%, rgba(10,27,63,0) 45%),
    url('./images/photos/contact-servers.jpg') center 40% / cover no-repeat;
}
.cmt-cta .cmt-hero__fx { opacity: .55; }
.cmt-hero__grid-bg {
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%);
}
.cmt-hero__glow {
  position: absolute; width: 520px; height: 520px; right: -120px; top: -160px; border-radius: 50%;
  background: radial-gradient(circle, rgba(204,51,51,.22), transparent 65%); pointer-events: none;
}
.cmt-hero__inner {
  position: relative; display: grid; grid-template-columns: 1.1fr .9fr; gap: 64px; align-items: center;
  padding-top: clamp(64px, 8vw, 104px); padding-bottom: clamp(72px, 9vw, 116px);
}
.cmt-hero__pill {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 8px 16px; border-radius: 999px;
  background: rgba(255,255,255,.10); border: 1px solid rgba(255,255,255,.22);
  font-size: 13px; font-weight: 600; letter-spacing: .02em; margin-bottom: 26px;
  animation: cmt-up .7s ease both;
}
.cmt-hero__pill-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--red); box-shadow: 0 0 0 4px rgba(204,51,51,.25); }
.cmt-hero__title {
  font-family: var(--head); font-weight: 800; letter-spacing: -.03em;
  font-size: clamp(36px, 5vw, 60px); line-height: 1.06; margin: 0 0 24px;
  animation: cmt-up .7s .08s ease both;
}
.cmt-hero__accent { color: var(--cyan); }
.cmt-hero__lead {
  font-size: clamp(16px, 1.4vw, 18px); color: rgba(234,242,255,.88); max-width: 56ch; margin: 0 0 34px;
  animation: cmt-up .7s .16s ease both;
}
.cmt-hero__ctas { display: flex; flex-wrap: wrap; gap: 14px; animation: cmt-up .7s .24s ease both; }
.cmt-hero__ticks {
  list-style: none; padding: 0; margin: 34px 0 0; display: flex; flex-wrap: wrap; gap: 12px 26px;
  font-size: 14px; color: rgba(234,242,255,.9); animation: cmt-up .7s .32s ease both;
}
.cmt-hero__ticks li { display: inline-flex; align-items: center; gap: 8px; }
.cmt-hero__ticks .cmt-icon { color: var(--cyan); }

.cmt-hero__visual { position: relative; animation: cmt-up .9s .2s ease both; }
.cmt-panel {
  background: rgba(255,255,255,.97); color: var(--ink);
  border-radius: 22px; padding: 26px; box-shadow: 0 30px 80px rgba(5,15,40,.45);
}
.cmt-panel__head { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-bottom: 18px; margin-bottom: 8px; border-bottom: 1px solid var(--line); }
.cmt-panel__title { font-family: var(--head); font-weight: 800; font-size: 17px; color: var(--navy); }
.cmt-panel__live { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; color: #16803c; background: #e8f7ee; padding: 5px 10px; border-radius: 999px; }
.cmt-panel__live i { width: 7px; height: 7px; border-radius: 50%; background: #22a356; animation: cmt-blink 1.8s ease-in-out infinite; }
.cmt-panel__rows { list-style: none; padding: 0; margin: 0; }
.cmt-panel__rows li {
  display: grid; grid-template-columns: 38px 1fr 90px auto; align-items: center; gap: 12px;
  padding: 13px 0; border-bottom: 1px dashed var(--line);
  animation: cmt-up .6s ease both;
}
.cmt-panel__rows li:last-child { border-bottom: 0; }
.cmt-panel__icon { width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; background: rgba(30,91,255,.08); color: var(--blue); }
.cmt-panel__label { font-weight: 600; font-size: 14.5px; color: var(--slate); }
.cmt-panel__bar { height: 6px; border-radius: 6px; background: #e8eef9; overflow: hidden; }
.cmt-panel__bar span { display: block; height: 100%; border-radius: 6px; background: linear-gradient(90deg, var(--blue), var(--cyan)); animation: cmt-grow 1.4s .4s ease both; transform-origin: left; }
.cmt-panel__ok { font-size: 12px; font-weight: 600; color: var(--muted); }

.cmt-float {
  position: absolute; display: flex; align-items: center; gap: 12px;
  background: #fff; color: var(--ink); border-radius: 14px; padding: 12px 16px;
  box-shadow: 0 18px 44px rgba(5,15,40,.30); animation: cmt-bob 6s ease-in-out infinite;
}
.cmt-float strong { display: block; font-family: var(--head); font-weight: 800; font-size: 17px; color: var(--navy); line-height: 1.1; }
.cmt-float small { font-size: 12px; color: var(--muted); }
.cmt-float__icon { width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; background: var(--blue); color: #fff; }
.cmt-float__icon--red { background: var(--red); }
.cmt-float--a { left: -36px; bottom: -28px; }
.cmt-float--b { right: -24px; top: -30px; animation-delay: -3s; }

/* ---------- Partner strip ---------- */
.cmt-strip { padding: 34px 0 30px; border-bottom: 1px solid var(--line); background: #fff; }
.cmt-strip__label { text-align: center; margin: 0 0 20px; font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }
.cmt-strip__viewport {
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.cmt-strip__track { display: flex; width: max-content; animation: cmt-marquee 60s linear infinite; }
.cmt-strip__viewport:hover .cmt-strip__track { animation-play-state: paused; }
.cmt-strip__item { width: 160px; height: 56px; padding: 0 22px; display: grid; place-items: center; }
.cmt-strip__item img { max-height: 40px; width: auto; object-fit: contain; transition: transform .25s ease; }
.cmt-strip__item img:hover { transform: scale(1.08); }

/* ---------- Sections ---------- */
.cmt-section { padding: clamp(72px, 9vw, 112px) 0; }
.cmt-section--alt { background: var(--bg-alt); }

.cmt-eyebrow {
  display: inline-flex; align-items: center; gap: 12px; margin: 0 0 16px;
  font-family: var(--head); font-size: 13px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase;
  color: var(--blue);
}
.cmt-eyebrow__num { color: var(--red); }
.cmt-eyebrow__sep { width: 28px; height: 2px; background: currentColor; opacity: .5; }
.cmt-eyebrow--light { color: var(--cyan); }
.cmt-h2 {
  font-family: var(--head); font-weight: 800; letter-spacing: -.025em;
  font-size: clamp(30px, 3.6vw, 46px); line-height: 1.1; margin: 0; color: var(--navy); max-width: 20ch;
}
.cmt-intro { color: var(--muted); font-size: 17px; max-width: 60ch; margin: 18px 0 0; }
.cmt-head--light .cmt-eyebrow { color: var(--cyan); }
.cmt-head--light .cmt-h2 { color: #fff; }
.cmt-head--center { text-align: center; }
.cmt-head--center .cmt-h2 { margin: 0 auto; }

.cmt-split-head { display: grid; grid-template-columns: 1.3fr 1fr; gap: 48px; align-items: end; margin-bottom: 52px; }
.cmt-split-head__aside p { color: var(--muted); font-size: 16.5px; margin: 0 0 16px; }

/* Numbered cards */
.cmt-numcards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
.cmt-numcard {
  position: relative; padding: 32px 28px; border-radius: var(--radius);
  background: #fff; border: 1px solid var(--line); box-shadow: var(--shadow-sm);
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
}
.cmt-numcard::before {
  content: ''; position: absolute; left: 28px; right: 28px; top: 0; height: 3px; border-radius: 0 0 3px 3px;
  background: linear-gradient(90deg, var(--blue), var(--red)); transform: scaleX(.25); transform-origin: left; transition: transform .35s ease;
}
.cmt-numcard:hover { transform: translateY(-6px); box-shadow: var(--shadow-md); border-color: rgba(30,91,255,.25); }
.cmt-numcard:hover::before { transform: scaleX(1); }
.cmt-numcard__num { font-family: var(--head); font-weight: 800; font-size: 40px; line-height: 1; color: rgba(30,91,255,.16); }
.cmt-numcard h3 { font-family: var(--head); font-weight: 700; font-size: 19px; color: var(--navy); margin: 18px 0 10px; }
.cmt-numcard p { margin: 0; color: var(--muted); font-size: 15px; }

/* Feature: cabling */
.cmt-feature { padding: clamp(72px, 9vw, 112px) 0; background: #fff; }
.cmt-feature__inner { display: grid; grid-template-columns: 1.05fr .95fr; gap: 72px; align-items: center; }
.cmt-feature__media { position: relative; padding: 0 0 56px 0; isolation: isolate; }
.cmt-feature__main {
  width: 100%; aspect-ratio: 4 / 3.2; object-fit: cover; border-radius: 22px;
  box-shadow: var(--shadow-md);
}
.cmt-feature__inset {
  position: absolute; right: -28px; bottom: 0; width: 42%; aspect-ratio: 3 / 4; object-fit: cover; object-position: center 40%;
  border-radius: 18px; border: 6px solid #fff; box-shadow: 0 24px 50px rgba(10,27,63,.25);
}
.cmt-feature__media::before {
  content: ''; position: absolute; left: -22px; top: -22px; width: 140px; height: 140px; border-radius: 22px; z-index: -1;
  background-image: radial-gradient(rgba(30,91,255,.35) 2px, transparent 2px); background-size: 16px 16px;
}
.cmt-feature__badge {
  position: absolute; left: 24px; bottom: 24px; display: flex; align-items: center; gap: 12px;
  background: #fff; border-radius: 14px; padding: 12px 18px; box-shadow: 0 18px 40px rgba(10,27,63,.22);
}
.cmt-feature__badge strong { display: block; font-family: var(--head); font-weight: 800; font-size: 17px; color: var(--navy); line-height: 1.1; }
.cmt-feature__badge small { font-size: 12.5px; color: var(--muted); }
.cmt-feature__badge-icon { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; background: var(--red); color: #fff; }
.cmt-feature__list { list-style: none; padding: 0; margin: 28px 0 34px; display: grid; grid-template-columns: 1fr 1fr; gap: 14px 20px; }
.cmt-feature__list li { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 15px; color: var(--slate); }
.cmt-feature__list li > span {
  width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center; flex-shrink: 0;
  background: rgba(30,91,255,.1); color: var(--blue);
}

/* Feature: security */
.cmt-security { padding: clamp(72px, 9vw, 112px) 0; background: #fff; }
.cmt-security__inner { display: grid; grid-template-columns: .95fr 1.05fr; gap: 72px; align-items: center; }
.cmt-security__cols { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin: 30px 0 34px; }
.cmt-security__group {
  padding: 20px; border-radius: 16px; background: var(--bg-alt); border: 1px solid var(--line);
}
.cmt-security__group h3 {
  display: flex; align-items: center; gap: 10px; margin: 0 0 14px;
  font-family: var(--head); font-weight: 700; font-size: 16px; color: var(--navy); line-height: 1.25;
}
.cmt-security__group h3 > span {
  width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; flex-shrink: 0;
  background: linear-gradient(135deg, var(--blue-3), var(--navy-2)); color: #fff;
}
.cmt-security__group ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 9px; }
.cmt-security__group li { display: flex; align-items: center; gap: 9px; font-size: 14px; font-weight: 500; color: var(--slate); }
.cmt-security__group li .cmt-icon { color: var(--red); }

.cmt-security__mosaic {
  position: relative; display: grid; gap: 14px;
  grid-template-columns: 1fr 1fr; grid-template-rows: repeat(3, 160px);
  grid-template-areas: "a b" "a d" "c d";
}
.cmt-security__tile { position: relative; margin: 0; border-radius: 18px; overflow: hidden; box-shadow: var(--shadow-md); background: var(--navy-2); }
.cmt-security__tile img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s ease; }
.cmt-security__tile:hover img { transform: scale(1.06); }
.cmt-security__tile::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(10,27,63,0) 45%, rgba(10,27,63,.75) 100%);
}
.cmt-security__tile figcaption {
  position: absolute; left: 14px; bottom: 12px; z-index: 1;
  font-family: var(--head); font-weight: 700; font-size: 14px; color: #fff;
  display: inline-flex; align-items: center; gap: 8px;
}
.cmt-security__tile figcaption::before { content: ''; width: 18px; height: 2px; background: var(--red); }
.cmt-security__live {
  position: absolute; top: 14px; right: 14px; z-index: 2;
  display: inline-flex; align-items: center; gap: 8px;
  padding: 7px 12px; border-radius: 999px; background: rgba(10,27,63,.78); backdrop-filter: blur(6px);
  color: #fff; font-size: 12px; font-weight: 600; letter-spacing: .06em;
}
.cmt-security__live i { width: 8px; height: 8px; border-radius: 50%; background: #ff4d4d; box-shadow: 0 0 0 4px rgba(255,77,77,.25); animation: cmt-blink 1.4s ease-in-out infinite; }

/* Network platforms */
.cmt-netp { padding: clamp(72px, 9vw, 112px) 0; background: #fff; }
.cmt-netp__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; align-items: stretch; }
.cmt-netp__card {
  position: relative; display: flex; flex-direction: column; height: 100%; padding: 30px 26px; border-radius: var(--radius); background: #fff;
  border: 1px solid var(--line); box-shadow: var(--shadow-sm); overflow: hidden;
  transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
}
.cmt-netp__card::after {
  content: ''; position: absolute; left: 0; right: 0; top: 0; height: 4px;
  background: linear-gradient(90deg, var(--blue), var(--cyan), var(--red));
}
.cmt-netp__card:hover { transform: translateY(-6px); box-shadow: var(--shadow-md); border-color: rgba(30,91,255,.25); }
.cmt-netp__top { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; }
.cmt-netp__icon {
  width: 52px; height: 52px; flex: none; border-radius: 14px; display: grid; place-items: center;
  color: #fff; background: linear-gradient(140deg, var(--blue), var(--navy-2));
  box-shadow: 0 8px 20px rgba(30,91,255,.25);
}
.cmt-netp__card h3 { font-family: var(--head); font-weight: 700; font-size: 21px; color: var(--navy); margin: 0; }
.cmt-netp__count { font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--red); }
.cmt-netp__card > p { color: var(--muted); font-size: 14.5px; margin: 0 0 20px; }
.cmt-netp__points { list-style: none; padding: 0; margin: 0 0 22px; display: grid; gap: 9px; }
.cmt-netp__points li { display: flex; align-items: flex-start; gap: 9px; font-size: 14px; font-weight: 500; color: var(--slate); line-height: 1.4; }
.cmt-netp__points li .cmt-icon { color: var(--blue); flex: none; margin-top: 3px; }
.cmt-netp__label {
  margin: auto 0 12px !important; padding-top: 18px; border-top: 1px solid var(--line);
  font-size: 12px !important; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--navy) !important;
}
.cmt-netp__brands { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(2, 1fr); grid-auto-rows: 64px; gap: 10px; min-height: calc(64px * 4 + 10px * 3); align-content: start; }
.cmt-netp__brands li {
  height: 64px; display: grid; place-items: center; padding: 8px 12px; text-align: center; overflow: hidden;
  border-radius: 12px; background: #fff; border: 1px solid var(--line);
  transition: border-color .25s ease, background .25s ease;
}
.cmt-netp__brands li:hover { border-color: rgba(30,91,255,.35); box-shadow: 0 6px 16px rgba(10,27,63,.08); }
.cmt-netp__brands img { max-height: 46px; max-width: 100%; transform: scale(1.35); width: auto; object-fit: contain; }
.cmt-netp__brands span { font-family: var(--head); font-weight: 800; font-size: 17px; letter-spacing: -.01em; color: var(--navy); line-height: 1.15; }

@media (max-width: 980px) { .cmt-netp__brands { min-height: 0; } .cmt-netp__card { height: auto; } }

/* Voice platforms */
.cmt-voice { padding: clamp(72px, 9vw, 112px) 0; background: var(--bg-alt); }
.cmt-voice__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.cmt-voice__card {
  position: relative; display: flex; flex-direction: column;
  padding: 28px 26px; border-radius: var(--radius); background: #fff;
  border: 1px solid var(--line); box-shadow: var(--shadow-sm); overflow: hidden;
  transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
}
.cmt-voice__card::before {
  content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 4px;
  background: linear-gradient(180deg, var(--blue), var(--red)); transform: scaleY(0); transform-origin: top; transition: transform .35s ease;
}
.cmt-voice__card:hover { transform: translateY(-6px); box-shadow: var(--shadow-md); border-color: rgba(30,91,255,.25); }
.cmt-voice__card:hover::before { transform: scaleY(1); }
.cmt-voice__brand {
  height: 64px; display: flex; align-items: center; gap: 12px; margin-bottom: 18px;
  padding-bottom: 18px; border-bottom: 1px solid var(--line);
}
.cmt-voice__brand img { max-height: 40px; max-width: 150px; width: auto; object-fit: contain; }
.cmt-voice__wordmark {
  font-family: var(--head); font-weight: 800; font-size: 26px; letter-spacing: -.02em; color: var(--navy);
}
.cmt-voice__brand img + .cmt-voice__wordmark { padding-left: 12px; border-left: 1px solid var(--line); color: var(--blue); }
.cmt-voice__card h3 { font-family: var(--head); font-weight: 700; font-size: 20px; color: var(--navy); margin: 0 0 10px; }
.cmt-voice__tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.cmt-voice__tag {
  display: inline-flex; align-items: center; padding: 4px 11px; border-radius: 999px;
  font-size: 12px; font-weight: 700; letter-spacing: .03em;
}
.cmt-voice__tag--cloud { background: rgba(30,91,255,.1); color: var(--blue); }
.cmt-voice__tag--onpremise { background: rgba(204,51,51,.1); color: var(--red); }
.cmt-voice__tag--devices { background: rgba(51,73,92,.1); color: var(--slate); }
.cmt-voice__card p { color: var(--muted); font-size: 14.5px; margin: 0 0 18px; }
.cmt-voice__card ul { list-style: none; padding: 0; margin: auto 0 0; display: grid; gap: 8px; }
.cmt-voice__card li { display: flex; align-items: center; gap: 9px; font-size: 13.5px; font-weight: 500; color: var(--slate); }
.cmt-voice__card li .cmt-icon { color: var(--blue); }
.cmt-voice__card--cta {
  color: #fff; border: 0; justify-content: center;
  background:
    radial-gradient(80% 80% at 100% 0%, rgba(95,214,245,.22), transparent 60%),
    linear-gradient(150deg, #2c56a8 0%, #0F2A5E 60%, #0A1B3F 100%);
}
.cmt-voice__card--cta::before { display: none; }
.cmt-voice__card--cta h3 { color: #fff; font-size: 21px; }
.cmt-voice__card--cta p { color: rgba(234,242,255,.82); margin-bottom: 24px; }
.cmt-voice__card--cta .cmt-btn { align-self: flex-start; }
.cmt-voice__cta-icon {
  width: 52px; height: 52px; border-radius: 14px; display: grid; place-items: center; margin-bottom: 18px;
  background: rgba(255,255,255,.12); color: var(--cyan);
}

/* Services */
.cmt-services { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
.cmt-svc {
  position: relative; display: flex; flex-direction: column;
  border-radius: var(--radius); background: #fff;
  border: 1px solid var(--line); box-shadow: var(--shadow-sm); overflow: hidden;
  transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
}
.cmt-svc__media { position: relative; height: 180px; overflow: hidden; background: var(--navy-2); }
.cmt-svc__media img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s ease; }
.cmt-svc__media::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(10,27,63,0) 40%, rgba(10,27,63,.55) 100%);
}
.cmt-svc:hover .cmt-svc__media img { transform: scale(1.07); }
.cmt-svc__media .cmt-svc__arrow { position: absolute; top: 14px; right: 14px; z-index: 1; background: rgba(255,255,255,.92); }
.cmt-svc__body { position: relative; display: flex; flex-direction: column; flex: 1; padding: 0 24px 24px; }
.cmt-svc__body .cmt-svc__icon { margin: -28px 0 18px; position: relative; z-index: 1; border: 3px solid #fff; }
.cmt-svc::after {
  content: ''; position: absolute; inset: auto 0 0 0; height: 4px;
  background: linear-gradient(90deg, var(--blue), var(--cyan)); transform: scaleX(0); transform-origin: left; transition: transform .35s ease;
}
.cmt-svc:hover { transform: translateY(-6px); box-shadow: var(--shadow-md); border-color: rgba(30,91,255,.25); }
.cmt-svc:hover::after { transform: scaleX(1); }
.cmt-svc__icon {
  width: 56px; height: 56px; border-radius: 14px; display: grid; place-items: center;
  background: linear-gradient(135deg, var(--blue-3), var(--navy-2)); color: #fff;
  box-shadow: 0 10px 22px rgba(30,91,255,.25);
}
.cmt-svc__arrow {
  width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
  color: var(--red); background: rgba(204,51,51,.08); transform: rotate(-45deg);
  transition: transform .3s ease, background .3s ease, color .3s ease;
}
.cmt-svc:hover .cmt-svc__arrow { transform: rotate(0); background: var(--red); color: #fff; }
.cmt-svc h3 { font-family: var(--head); font-weight: 700; font-size: 19px; line-height: 1.25; color: var(--navy); margin: 0 0 10px; }
.cmt-svc p { color: var(--muted); font-size: 14.5px; margin: 0 0 18px; }
.cmt-svc ul { list-style: none; padding: 16px 0 0; margin: 0 0 22px; border-top: 1px solid var(--line); display: grid; gap: 8px; }
.cmt-svc li { display: flex; align-items: center; gap: 9px; font-size: 13.5px; font-weight: 500; color: var(--slate); }
.cmt-svc li .cmt-icon { color: var(--blue); }
.cmt-svc__link {
  margin-top: auto; display: inline-flex; align-items: center; gap: 7px;
  font-family: var(--head); font-weight: 700; font-size: 14px; color: var(--blue); text-decoration: none;
}
.cmt-svc__link .cmt-icon { transition: transform .2s ease; }
.cmt-svc__link:hover { color: var(--red); }
.cmt-svc__link:hover .cmt-icon { transform: translateX(4px); }

/* Why */
.cmt-why {
  position: relative; color: #fff; overflow: hidden;
  background:
    radial-gradient(60% 80% at 100% 0%, rgba(95,214,245,.16), transparent 60%),
    linear-gradient(160deg, #0F2A5E 0%, #0A1B3F 100%);
}
.cmt-why .cmt-head { margin-bottom: 52px; }
.cmt-why__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
.cmt-why__card {
  padding: 32px 28px; border-radius: var(--radius);
  background: rgba(255,255,255,.05); border: 1px solid rgba(255,255,255,.12);
  transition: background .25s ease, transform .25s ease, border-color .25s ease;
}
.cmt-why__card:hover { background: rgba(255,255,255,.09); border-color: rgba(95,214,245,.45); transform: translateY(-5px); }
.cmt-why__num {
  display: inline-grid; place-items: center; width: 46px; height: 46px; border-radius: 12px;
  background: var(--red); font-family: var(--head); font-weight: 800; font-size: 16px;
}
.cmt-why__card h3 { font-family: var(--head); font-weight: 700; font-size: 19px; margin: 20px 0 10px; }
.cmt-why__card p { margin: 0; color: rgba(234,242,255,.75); font-size: 15px; }

.cmt-stats {
  display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 56px;
  border-top: 1px solid rgba(255,255,255,.14);
}
.cmt-stat { padding: 34px 24px 0; border-left: 1px solid rgba(255,255,255,.14); }
.cmt-stat:first-child { border-left: 0; padding-left: 0; }
.cmt-stat strong { display: block; font-family: var(--head); font-weight: 800; font-size: clamp(36px, 4vw, 52px); line-height: 1; color: #fff; letter-spacing: -.02em; }
.cmt-stat strong::after { content: ''; display: block; width: 32px; height: 3px; background: var(--red); margin-top: 14px; }
.cmt-stat span { display: block; margin-top: 12px; color: rgba(234,242,255,.75); font-size: 14.5px; }

/* Process */
.cmt-process { list-style: none; padding: 0; margin: 52px 0 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; counter-reset: step; }
.cmt-step { position: relative; padding: 30px 26px; border-radius: var(--radius); background: var(--bg-alt); border: 1px solid var(--line); }
.cmt-step:not(:last-child)::after {
  content: ''; position: absolute; top: 52px; right: -22px; width: 22px; height: 2px;
  background: linear-gradient(90deg, var(--blue), transparent);
}
.cmt-step__num {
  display: inline-grid; place-items: center; width: 46px; height: 46px; border-radius: 50%;
  background: #fff; border: 2px solid var(--blue); color: var(--blue);
  font-family: var(--head); font-weight: 800; font-size: 15px;
}
.cmt-step h3 { font-family: var(--head); font-weight: 700; font-size: 19px; color: var(--navy); margin: 18px 0 8px; }
.cmt-step p { margin: 0; color: var(--muted); font-size: 15px; }

.cmt-quote {
  position: relative; margin-top: 56px; padding: clamp(32px, 5vw, 56px);
  border-radius: 24px; color: #fff; overflow: hidden;
  background: linear-gradient(135deg, #3E6FCB 0%, #2c56a8 50%, #0F2A5E 100%);
  box-shadow: var(--shadow-md);
}
.cmt-quote__mark { position: absolute; right: 36px; top: 28px; width: 110px; height: 110px; fill: rgba(255,255,255,.10); }
.cmt-quote blockquote {
  position: relative; margin: 0 0 28px; max-width: 46ch;
  font-family: var(--head); font-weight: 600; font-size: clamp(20px, 2.2vw, 28px); line-height: 1.4; letter-spacing: -.01em;
}
.cmt-quote__cite { display: flex; align-items: center; gap: 14px; }
.cmt-quote__avatar { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: var(--red); font-family: var(--head); font-weight: 800; font-size: 18px; }
.cmt-quote__cite strong { display: block; font-family: var(--head); font-size: 16px; }
.cmt-quote__cite small { color: rgba(234,242,255,.75); font-size: 14px; }

/* Partners grid */
.cmt-brands { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; margin-top: 48px; }
.cmt-brands__card {
  height: 92px; padding: 18px; border-radius: 14px; background: #fff; border: 1px solid var(--line);
  display: grid; place-items: center; box-shadow: var(--shadow-sm);
  transition: transform .25s ease, box-shadow .25s ease;
}
.cmt-brands__card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
.cmt-brands__card img { max-height: 100%; max-width: 100%; width: auto; object-fit: contain; }

/* CTA */
.cmt-cta {
  position: relative; color: #fff; padding: clamp(72px, 9vw, 108px) 0; overflow: hidden;
  background:
    radial-gradient(50% 80% at 100% 100%, rgba(204,51,51,.22), transparent 60%),
    radial-gradient(60% 80% at 0% 0%, rgba(95,214,245,.18), transparent 60%),
    linear-gradient(135deg, #2c56a8 0%, #0F2A5E 60%, #0A1B3F 100%);
}
.cmt-cta__inner { position: relative; }
.cmt-cta__top { display: grid; grid-template-columns: 1.05fr .95fr; gap: 64px; align-items: center; }
.cmt-cta__copy { max-width: 600px; }
.cmt-cta__visual { position: relative; }
.cmt-cta__figure {
  position: relative; margin: 0; border-radius: 22px; overflow: hidden; aspect-ratio: 3 / 2;
  border: 1px solid rgba(95,214,245,.35);
  box-shadow: 0 30px 70px rgba(0,0,0,.45), 0 0 0 8px rgba(255,255,255,.04), 0 0 60px rgba(95,214,245,.18);
}
.cmt-cta__figure img { width: 100%; height: 100%; object-fit: cover; }
.cmt-cta__figure::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(30,91,255,.08), rgba(10,27,63,.35));
}
.cmt-cta__scan {
  position: absolute; left: 0; right: 0; top: 0; height: 2px; z-index: 1;
  background: linear-gradient(90deg, transparent, rgba(95,214,245,.9), transparent);
  box-shadow: 0 0 14px rgba(95,214,245,.8);
  animation: cmt-scan 4.5s ease-in-out infinite;
}
@keyframes cmt-scan { 0% { top: 0; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
.cmt-cta__tag {
  position: absolute; z-index: 2; display: flex; align-items: center; gap: 10px;
  border-radius: 14px; box-shadow: 0 18px 40px rgba(0,0,0,.35);
}
.cmt-cta__tag--top {
  top: -16px; left: 24px; padding: 8px 14px; border-radius: 999px;
  background: rgba(10,27,63,.85); border: 1px solid rgba(95,214,245,.4); backdrop-filter: blur(6px);
  font-size: 12.5px; font-weight: 600; letter-spacing: .04em; color: #fff;
}
.cmt-cta__tag--top i { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 0 4px rgba(34,197,94,.25); animation: cmt-blink 1.6s ease-in-out infinite; }
.cmt-cta__tag--bottom { right: -18px; bottom: -22px; padding: 12px 16px; background: #fff; color: var(--ink); }
.cmt-cta__tag--bottom strong { display: block; font-family: var(--head); font-weight: 800; font-size: 16px; color: var(--navy); line-height: 1.15; }
.cmt-cta__tag--bottom small { font-size: 12px; color: var(--muted); }
.cmt-cta__tag-icon { width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; background: var(--red); color: #fff; }
.cmt-cta .cmt-h2 { color: #fff; max-width: 18ch; }
.cmt-cta__lead { color: rgba(234,242,255,.85); font-size: 17px; max-width: 52ch; margin: 20px 0 32px; }
.cmt-cta__cards { display: grid; grid-template-columns: 1fr 1fr 1.3fr; gap: 16px; margin-top: 64px; }
.cmt-contact {
  display: flex; align-items: center; gap: 16px; padding: 20px 22px; border-radius: 16px;
  background: rgba(10,27,63,.55); border: 1px solid rgba(255,255,255,.18); backdrop-filter: blur(8px);
  color: #fff; text-decoration: none; font-weight: 600; font-size: 15.5px;
  transition: background .2s ease, border-color .2s ease, transform .2s ease;
}
a.cmt-contact:hover { background: rgba(10,27,63,.8); border-color: rgba(95,214,245,.5); transform: translateY(-3px); }
.cmt-contact__num { display: block; color: inherit; text-decoration: none; transition: color .2s ease; }
.cmt-contact__num:hover { color: var(--cyan); }
.cmt-contact__num em { font-style: normal; font-size: 12px; font-weight: 600; color: rgba(234,242,255,.6); margin-left: 6px; }
.cmt-contact small { display: block; font-weight: 500; font-size: 12.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--cyan); margin-bottom: 2px; }
.cmt-contact__icon { width: 48px; height: 48px; border-radius: 12px; display: grid; place-items: center; background: #fff; color: var(--blue); flex-shrink: 0; }

/* Footer */
.cmt-footer { background: var(--navy); color: rgba(234,242,255,.75); padding-top: 72px; }
.cmt-footer__top { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1.2fr; gap: 48px; padding-bottom: 56px; }
.cmt-footer__brand p { font-size: 14.5px; max-width: 38ch; margin: 22px 0 24px; }
.cmt-footer__col h4 {
  font-family: var(--head); font-weight: 700; font-size: 15px; color: #fff; margin: 8px 0 20px;
  padding-bottom: 12px; position: relative;
}
.cmt-footer__col h4::after { content: ''; position: absolute; left: 0; bottom: 0; width: 28px; height: 2px; background: var(--red); }
.cmt-footer__col nav, .cmt-footer__contact { display: flex; flex-direction: column; gap: 11px; }
.cmt-footer__col a, .cmt-footer__contact span { font-size: 14.5px; text-decoration: none; transition: color .2s ease; }
.cmt-footer__col a:hover { color: var(--cyan); }
.cmt-footer__contact a, .cmt-footer__contact span { display: flex; align-items: flex-start; gap: 10px; }
.cmt-footer__contact .cmt-icon { color: var(--cyan); margin-top: 3px; }
.cmt-footer__bottom {
  display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;
  border-top: 1px solid rgba(255,255,255,.10); padding-top: 22px; padding-bottom: 22px; font-size: 13.5px;
}
.cmt-footer__bottom p { margin: 0; }

/* ---------- Motion ---------- */
.cmt-reveal { opacity: 0; transform: translateY(22px); transition: opacity .7s ease, transform .7s ease; }
.cmt-reveal.is-visible { opacity: 1; transform: none; }
@keyframes cmt-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes cmt-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes cmt-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@keyframes cmt-blink { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
@keyframes cmt-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* ---------- Responsive ---------- */
@media (max-width: 1340px) {
  .cmt-nav__phone { display: none; }
}
@media (max-width: 1180px) {
  .cmt-nav__phone { display: none; }
  .cmt-nav__links { gap: 22px; }
  .cmt-services, .cmt-numcards, .cmt-why__grid, .cmt-process, .cmt-voice__grid, .cmt-netp__grid { grid-template-columns: repeat(2, 1fr); }
  .cmt-step:not(:last-child)::after { display: none; }
  .cmt-footer__top { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 980px) {
  .cmt-topbar__inner > .cmt-topbar__item { display: none; }
  .cmt-topbar__inner { justify-content: center; }
  .cmt-nav__inner { height: 80px; }
  .cmt-logo__mark { width: 52px; height: 52px; }
  .cmt-logo__word { font-size: 27px; }
  .cmt-nav__actions { display: none; }
  .cmt-nav__burger { display: flex; }
  .cmt-nav__links {
    position: absolute; top: 100%; left: 0; right: 0; flex-direction: column; gap: 0;
    background: #fff; border-bottom: 1px solid var(--line); box-shadow: 0 20px 40px rgba(10,27,63,.12);
    padding: 8px 28px 24px; display: none;
  }
  .cmt-nav__links.is-open { display: flex; }
  .cmt-nav__links { align-items: stretch; }
  .cmt-nav__link { padding: 14px 0; border-bottom: 1px solid var(--line); }
  .cmt-nav__link::after { display: none; }
  .cmt-nav__chev { display: none; }
  .cmt-nav__item--drop { display: flex; flex-wrap: wrap; align-items: center; border-bottom: 1px solid var(--line); }
  .cmt-nav__item--drop > .cmt-nav__link { flex: 1; border-bottom: 0; }
  .cmt-nav__subtoggle {
    display: grid; place-items: center; width: 40px; height: 40px; border: 0; border-radius: 10px;
    background: var(--bg-alt); color: var(--slate); cursor: pointer; transition: transform .25s ease;
  }
  .cmt-nav__item--drop.is-sub-open .cmt-nav__subtoggle { transform: rotate(180deg); }
  .cmt-nav__dropdown {
    position: static; width: 100%; margin: 0 0 10px; padding: 4px 0 0; transform: none; box-shadow: none; border: 0;
    display: none; opacity: 1; visibility: visible;
  }
  .cmt-nav__dropdown::before, .cmt-nav__dropdown::after { display: none; }
  .cmt-nav__item--drop:hover .cmt-nav__dropdown, .cmt-nav__item--drop:focus-within .cmt-nav__dropdown { transform: none; }
  .cmt-nav__item--drop.is-sub-open .cmt-nav__dropdown { display: block; opacity: 1; visibility: visible; transform: none; }
  .cmt-nav__dropgrid { grid-template-columns: 1fr; }
  .cmt-nav__suball { justify-content: flex-start; padding: 12px; }
  .cmt-nav__mobile-cta { display: block; margin-top: 16px; text-align: center; background: var(--red); color: #fff !important; border-radius: 10px; border-bottom: 0 !important; }
  .cmt-cta__cards { grid-template-columns: 1fr; margin-top: 40px; }
  .cmt-cta__top { grid-template-columns: 1fr; gap: 48px; }
  .cmt-cta__tag--bottom { right: 8px; }
  .cmt-hero__inner, .cmt-cta__inner, .cmt-split-head, .cmt-feature__inner, .cmt-security__inner { grid-template-columns: 1fr; }
  .cmt-security__inner { gap: 48px; }
  .cmt-feature__inner { gap: 48px; }
  .cmt-feature__inset { right: 0; }
  .cmt-split-head { gap: 20px; }
  .cmt-hero__visual { max-width: 560px; margin: 24px auto 0; width: 100%; }
  .cmt-float--a { left: -8px; }
  .cmt-float--b { right: -8px; }
  .cmt-brands { grid-template-columns: repeat(4, 1fr); }
  .cmt-stats { grid-template-columns: repeat(2, 1fr); }
  .cmt-stat:nth-child(3) { border-left: 0; padding-left: 0; }
}
@media (max-width: 640px) {
  .cmt-container { padding: 0 20px; }
  .cmt-topbar__right { gap: 16px; font-size: 12px; }
  .cmt-topbar__right a:first-child { display: none; }
  .cmt-logo__mark { width: 46px; height: 46px; }
  .cmt-logo__word { font-size: 24px; }
  .cmt-logo__tagline { font-size: 9.5px; letter-spacing: .18em; }
  .cmt-services, .cmt-numcards, .cmt-why__grid, .cmt-process, .cmt-voice__grid, .cmt-netp__grid { grid-template-columns: 1fr; }
  .cmt-feature__list, .cmt-security__cols { grid-template-columns: 1fr; }
  .cmt-security__mosaic { grid-template-rows: repeat(3, 120px); gap: 10px; }
  .cmt-security__tile figcaption { font-size: 12.5px; left: 10px; bottom: 9px; }
  .cmt-feature__badge { left: 12px; bottom: 12px; }
  .cmt-brands { grid-template-columns: repeat(3, 1fr); }
  .cmt-brands__card { height: 76px; padding: 14px; }
  .cmt-panel { padding: 20px; }
  .cmt-panel__rows li { grid-template-columns: 34px 1fr auto; }
  .cmt-panel__bar { display: none; }
  .cmt-float { display: none; }
  .cmt-footer__top { grid-template-columns: 1fr; gap: 36px; }
  .cmt-hero__ctas .cmt-btn { width: 100%; }
}

@media (prefers-reduced-motion: reduce) {
  .cmt-site *, .cmt-site *::before, .cmt-site *::after { animation: none !important; transition: none !important; }
  .cmt-reveal { opacity: 1; transform: none; }
  html { scroll-behavior: auto; }
}
`;
