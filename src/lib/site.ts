// Single place for business details.
export const site = {
  name: "Kit Out",
  tagline: "Container Co.",
  description:
    "Kit Out converts shipping containers into insulated offices, homes and secure storage in Bessemer, Alabama — finished in the workshop and delivered ready to use.",
  slogan: "Your box. Your build. Your way.",
  email: "info@kitoutcontainer.com",
  phone: "(256) 227-9757",
  phoneHref: "tel:+12562279757",
  whatsappHref: "https://wa.me/12562279757",
  address: "1166 Raimund Muscoda Rd, Bessemer, AL 35020",
  mapHref: "https://www.google.com/maps/search/?api=1&query=1166+Raimund+Muscoda+Rd%2C+Bessemer%2C+AL+35020",
  hours: [
    { day: "Monday–Friday", time: "8:00 AM–5:00 PM" },
    { day: "Saturday and Sunday", time: "Closed" },
  ],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/1461688940359627" },
    { label: "Instagram", href: "https://www.instagram.com/kitoutcontainerco/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/kit-out-container-co/" },
    { label: "YouTube", href: "https://www.youtube.com/@kitoutcontainerco" },
  ],
};

// Rick approved prices and lease-to-own on 2026-11-19.
// showPrices: unit prices (models.ts `price`) and the empty-container prices.
// showLeaseToOwn: the lease-to-own line on the homepage and the FAQ answer.
// Kit Out's Acorn Finance pre-qualification link (Rick, 2026-12-01). It carries the dealer code
// d=EG5R8, so applications land in Kit Out's Acorn account. Keep the query string exactly as is.
export const financeHref = "https://www.acornfinance.com/pre-qualify/?d=EG5R8&utm_medium=web_pre_qual_banner";

export const pending = {
  showPrices: true,
  showLeaseToOwn: true,
};

// Approved by Rick on 2026-12-01. Applies to container offices and builds.
export const paymentTerms = "Payment terms: 50% down to get started, and 50% upon completion and inspection.";

export const emptyContainerLine =
  "Need just the box? New one-trip 20 ft containers from $3,500 and 40 ft high-cubes from $4,850 — call (256) 227-9757 for current stock and delivery.";

export const nav = [
  { label: "Home", href: "/" },
  { label: "Units", href: "/models" },
  { label: "Hardscapes", href: "/hardscapes" },
  { label: "How It Works", href: "/process" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
