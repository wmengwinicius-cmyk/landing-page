/** Shared, locale-independent site constants. */
export const site = {
  assessmentUrl: "https://formulario.summitvisa.com/",
  phone: "+1 (919) 985-0688",
  phoneHref: "tel:+19199850688",
  email: "info@summitvisa.com",
  emailHref: "mailto:info@summitvisa.com",
};

/** Stats reused across the hero and the about section. */
export const statValues = {
  profiles: "+500",
  approval: "+90%",
  countries: "12+",
};

/** In-page navigation anchors (ids must match the section elements). */
export const navItems = [
  { id: "home", key: "home" },
  { id: "quem-somos", key: "about" },
  { id: "vistos", key: "visas" },
  { id: "especialista", key: "expert" },
  { id: "contato", key: "contact" },
] as const;
