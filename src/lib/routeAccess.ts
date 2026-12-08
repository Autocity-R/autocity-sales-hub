/**
 * Centrale, pure route-toegangslogica.
 *
 * Reden van bestaan: de rol-guards zaten verspreid in ProtectedRoute /
 * RoleProtectedRoute, waardoor owner/admin per ongeluk mee-matchte op
 * rol-specifieke allowlists en naar het dashboard werd gestuurd.
 * Alles hier is puur (rol + pad → besluit) zodat het te unit-testen is.
 */

export type Role = string | null;

/** Rollen met volledige CRM-toegang: nooit redirecten op basis van rol. */
export const FULL_ACCESS_ROLES = [
  "owner",
  "admin",
  "manager",
  "verkoper",
  "operationeel",
  "user",
  "aftersales_manager",
] as const;

export const hasFullAccess = (role: Role): boolean =>
  !!role && (FULL_ACCESS_ROLES as readonly string[]).includes(role);

/** Rollen met een gesloten, eigen omgeving. */
export const CLOSED_ROLE_ROUTES: Record<string, string> = {
  uitdeuker_extern: "/werkplaats/uitdeuken",
  schadeherstel: "/werkplaats/schadeherstel",
  poetser: "/werkplaats/poetsen",
};

/** Read-only inzicht-routes voor de operationeel directeur. */
export const DIRECTIE_ALLOWED_PREFIXES = [
  "/directie",
  "/rapportages",
  "/werkplaats/planning",
  "/werkplaats/agenda",
  "/loan-cars",
  "/werkplaats/facturen",
  "/werkplaats/inname",
  "/werkplaats/goedkeuren",
  "/werkplaats/klanten",
  "/werkplaats/poetsen",
  "/werkplaats/uitdeuken",
  "/werkplaats/onderdelen",
  "/werkplaats/autos",
  "/warranty",
  "/garantie",
  "/customers",
  "/inventory",
];

/** Monteur: eigen werk + agenda. */
export const MONTEUR_ALLOWED_PREFIXES = [
  "/werkplaats/mijn-werk",
  "/werkplaats/mijn-planning",
  "/werkplaats/agenda",
  "/werkplaats/overzicht",
  "/uitdeuk",
  "/operationeel",
];

export const WERKPLAATS_CHEF_BLOCKED_PREFIXES = [
  "/werkplaats/poetsen",
  "/werkplaats/uitdeuken",
  "/garantie",
];

export const WERKPLAATS_CHEF_ALLOWED_PREFIXES = [
  "/werkplaats",
  "/loan-cars",
  "/settings",
  "/inventory/consumer",
  "/warranty",
  "/customers",
];

/** Administratie: plat, alleen-lezen inzicht in voorraad, klanten en facturen. */
export const ADMINISTRATIE_ALLOWED_PREFIXES = [
  "/loan-cars/historie",
  "/inventory",
  "/customers",
  "/suppliers",
  "/werkplaats/facturen",
];

/**
 * Verkoper: mag de inname-flow gebruiken, maar het GOEDKEUREN van werk
 * (na schadeherstel/werkplaats) blijft aftersales-werk. Onderdelen bestellen
 * mag hij wél: hij zet bestellingen klaar voor aftersales.
 */
export const VERKOPER_BLOCKED_PREFIXES = ["/werkplaats/goedkeuren"];

/** Inname-routes (lijst + detail/foto-flow). */
export const INNAME_PREFIXES = ["/werkplaats/inname"];

export const getHomeRouteForRole = (role: Role): string => {
  if (role && CLOSED_ROLE_ROUTES[role]) return CLOSED_ROLE_ROUTES[role];
  if (role === "monteur") return "/werkplaats/mijn-werk";
  if (role === "werkplaats_chef") return "/werkplaats";
  if (role === "operationeel_directeur") return "/directie";
  if (role === "aftersales_manager") return "/werkplaats";
  if (role === "administratie") return "/inventory";
  return "/";
};

const startsWithAny = (path: string, prefixes: string[]) =>
  prefixes.some((p) => path === p || path.startsWith(p + "/") || path.startsWith(p));

export type RouteDecision = { allowed: true } | { allowed: false; redirectTo: string };

/**
 * Bepaalt of een rol een pad mag openen. Onbekende/nog niet geladen rol (null)
 * wordt NOOIT geredirect — de aanroeper wacht op roleLoading.
 */
export const canAccessRoute = (role: Role, pathname: string): RouteDecision => {
  if (role === "verkoper" && startsWithAny(pathname, VERKOPER_BLOCKED_PREFIXES)) {
    return { allowed: false, redirectTo: "/werkplaats/inname" };
  }

  if (!role || hasFullAccess(role)) return { allowed: true };

  const closed = CLOSED_ROLE_ROUTES[role];
  if (closed) {
    return pathname === closed ? { allowed: true } : { allowed: false, redirectTo: closed };
  }

  if (role === "operationeel_directeur") {
    return startsWithAny(pathname, DIRECTIE_ALLOWED_PREFIXES)
      ? { allowed: true }
      : { allowed: false, redirectTo: "/directie" };
  }

  if (role === "monteur") {
    return startsWithAny(pathname, MONTEUR_ALLOWED_PREFIXES)
      ? { allowed: true }
      : { allowed: false, redirectTo: "/werkplaats/mijn-werk" };
  }

  if (role === "werkplaats_chef") {
    const blocked = startsWithAny(pathname, WERKPLAATS_CHEF_BLOCKED_PREFIXES);
    const allowed = startsWithAny(pathname, WERKPLAATS_CHEF_ALLOWED_PREFIXES);
    return !blocked && allowed ? { allowed: true } : { allowed: false, redirectTo: "/werkplaats" };
  }

  if (role === "administratie") {
    return startsWithAny(pathname, ADMINISTRATIE_ALLOWED_PREFIXES)
      ? { allowed: true }
      : { allowed: false, redirectTo: "/inventory" };
  }

  // Overige/onbekende rollen: geen rol-redirect (RLS bepaalt de data).
  return { allowed: true };
};

/* ============ Feature-toegang (gebruikt door RoleProtectedRoute) ============ */

const isAdminRole = (role: Role) => role === "admin" || role === "owner";

export const featureAccess: Record<string, (role: Role) => boolean> = {
  reports: (r) => isAdminRole(r) || r === "manager" || r === "aftersales_manager",
  leads: (r) => isAdminRole(r) || r === "manager" || r === "verkoper",
  customers: (r) =>
    isAdminRole(r) || r === "manager" || r === "verkoper" || r === "aftersales_manager" || r === "werkplaats_chef" ||
    r === "operationeel_directeur" || r === "administratie",
  "ai-agents": (r) =>
    isAdminRole(r) || r === "manager" || r === "verkoper" || r === "operationeel" ||
    r === "aftersales_manager",
  settings: (r) => isAdminRole(r),
  taxatie: (r) => isAdminRole(r) || r === "manager" || r === "verkoper",
  rapportages: (r) => isAdminRole(r) || r === "manager" || r === "operationeel_directeur",
  /** Poets-omzet + tracking: directie, leiding en aftersales (factuurcontrole extern poetsbedrijf). */
  "poets-rapportage": (r) =>
    isAdminRole(r) || r === "manager" || r === "operationeel_directeur" || r === "aftersales_manager",
  /** Inname doen: aftersales + werkplaats + verkoop. */
  inname: (r) =>
    isAdminRole(r) || r === "manager" || r === "operationeel" || r === "verkoper" ||
    r === "aftersales_manager" || r === "werkplaats_chef",
  /** Werk goedkeuren (start interne facturatie): nooit de verkoper. */
  goedkeuren: (r) =>
    isAdminRole(r) || r === "manager" || r === "aftersales_manager" || r === "werkplaats_chef",
  /** Prijschecker (normuren + arbeidsprijzen): balie/verkoop + leiding, geen vakmannen. */
  prijslijst: (r) =>
    isAdminRole(r) || r === "manager" || r === "aftersales_manager" || r === "werkplaats_chef" ||
    r === "verkoper",
  /** Handmatige facturen opmaken (knop "Nieuwe factuur"); directeur via RLS wi_insert_directeur. */
  "handmatige-facturen": (r) => isAdminRole(r) || r === "aftersales_manager" || r === "operationeel_directeur",
  /**
   * Externe goedgekeurde werkorders zonder factuur alsnog factureren of als "geen factuur nodig"
   * wegklikken (cockpit + vangnet). Gelijk aan de rolcheck in werkorder_factuur_niet_nodig en
   * de RLS wi_insert_directeur/wi_update_directeur_concept voor de directeur.
   */
  "extern-factureren": (r) => isAdminRole(r) || r === "aftersales_manager" || r === "operationeel_directeur",
  /**
   * Onderdelen bestellen/inzien. Verkoop en owner zetten bestellingen klaar
   * zodat aftersales ze kan afhandelen; facturatie/goedkeuren blijft gescheiden.
   */
  onderdelen: (r) =>
    isAdminRole(r) || r === "manager" || r === "verkoper" || r === "operationeel" ||
    r === "aftersales_manager" || r === "werkplaats_chef" || r === "operationeel_directeur",
  /**
   * Transport-overzicht + binnenmelden (aangekomen). Aftersales doet de inname bij
   * aankomst en mag daarom ook binnenmelden. Vakmanrollen, administratie en de
   * operationeel directeur krijgen hier géén toegang.
   */
  transport: (r) =>
    isAdminRole(r) || r === "manager" || r === "verkoper" || r === "operationeel" ||
    r === "user" || r === "aftersales_manager",
  /**
   * Kenteken van een voorraadauto invullen/wijzigen. Aftersales registreert het
   * kenteken van importauto's; verder blijven hun voertuigrechten ongewijzigd.
   */
  kenteken: (r) =>
    isAdminRole(r) || r === "manager" || r === "verkoper" || r === "aftersales_manager",
};

/**
 * Actie-rechten (pure functies, gedeeld met useRoleAccess en unit-tests).
 * operationeel_directeur heeft dezelfde checklist-/toewijs-/planrechten als aftersales_manager.
 */
const ADMIN_ROLES = ["admin", "owner"];
const CHECKLIST_MANAGERS = ["manager", "verkoper", "aftersales_manager", "werkplaats_chef", "operationeel_directeur"];
const WORK_ORDER_MANAGERS = ["manager", "aftersales_manager", "werkplaats_chef"];

export const canManageChecklistsRole = (role: Role): boolean =>
  !!role && (ADMIN_ROLES.includes(role) || CHECKLIST_MANAGERS.includes(role));
export const canAssignTasksRole = canManageChecklistsRole;
export const canManageWorkOrdersRole = (role: Role): boolean =>
  !!role && (ADMIN_ROLES.includes(role) || WORK_ORDER_MANAGERS.includes(role));
export const canPlanWorkOrdersRole = (role: Role): boolean =>
  canManageWorkOrdersRole(role) || role === "operationeel_directeur";
/** Geplande order annuleren (status 'geannuleerd'): beheerders + operationeel directeur. Hard verwijderen NIET. */
export const canCancelWorkOrdersRole = canPlanWorkOrdersRole;
/** Poets-volgorde aanpassen + poets-card annuleren. */
export const canManagePoetsRole = (role: Role): boolean =>
  !!role && ["owner", "admin", "manager", "aftersales_manager", "werkplaats_chef", "operationeel_directeur"].includes(role);
/** Goedkeuren / terugsturen in het Goedkeuren-menu. */
export const canApproveWorkOrdersRole = canPlanWorkOrdersRole;

/**
 * Welke disciplines een rol zelf mag AANMAKEN (Planning "Taak toevoegen", Werkplaats > Auto's "Taak toewijzen").
 * Operationeel directeur: alleen werkplaats + schadeherstel (spuit); poets/uitdeuk blijft zoals het was.
 * Administratie: niets (alleen inzien). Overige rollen: ongewijzigd alle vier.
 */
export type CreateDiscipline = "spuit" | "werkplaats" | "uitdeuk" | "poets";
export const ALL_CREATE_DISCIPLINES: CreateDiscipline[] = ["spuit", "werkplaats", "uitdeuk", "poets"];
export const workOrderCreateDisciplinesRole = (role: Role): CreateDiscipline[] => {
  if (role === "operationeel_directeur") return ["spuit", "werkplaats"];
  if (role === "administratie") return [];
  return ALL_CREATE_DISCIPLINES;
};
/**
 * Externe klant + extern voertuig aanmaken: vereist rechten op contacts/vehicles die de
 * operationeel directeur niet heeft (en niet krijgt). Daarom alleen intern voor OD.
 */
export const canCreateExternWorkOrderRole = (role: Role): boolean =>
  role !== "operationeel_directeur" && role !== "administratie";


/** Onderdelen bestellen/aanpassen/status — gelijk aan RLS-policy parts_rw op parts_orders (verkoper apart, administratie alleen inzien). */
export const PARTS_MANAGE_ROLES = ["owner", "admin", "manager", "operationeel", "aftersales_manager", "werkplaats_chef", "operationeel_directeur"];
export const canManagePartsOrdersRole = (role: Role) => !!role && PARTS_MANAGE_ROLES.includes(role);

/** Garantieclaims aanmaken/afwikkelen/klantmails (zelfde als aftersales). warranty_claims INSERT/UPDATE-RLS staat al open voor ingelogde gebruikers. */
export const WARRANTY_MANAGE_ROLES = ["owner", "admin", "manager", "verkoper", "aftersales_manager", "operationeel_directeur"];
export const canManageWarrantyClaimsRole = (role: Role) => !!role && WARRANTY_MANAGE_ROLES.includes(role);

/** Leenauto's uitlenen/innemen — gelijk aan public.leenauto_mag_schrijven(). */
export const LEENAUTO_WRITE_ROLES = ["owner", "admin", "manager", "aftersales_manager", "werkplaats_chef", "verkoper", "operationeel", "operationeel_directeur"];
/** Leenauto-historie lezen — gelijk aan public.leenauto_mag_lezen(). */
export const LEENAUTO_READ_ROLES = [...LEENAUTO_WRITE_ROLES, "administratie"];
export const canWriteLeenautoRole = (role: Role) => !!role && LEENAUTO_WRITE_ROLES.includes(role);
/** Leenauto toevoegen/bewerken/uit gebruik nemen — gelijk aan database leenauto_mag_beheren(). */
export const LEENAUTO_MANAGE_ROLES = ["owner", "admin", "manager", "aftersales_manager", "operationeel_directeur"];
export const canManageLeenautoRole = (role: Role) => !!role && LEENAUTO_MANAGE_ROLES.includes(role);
export const canReadLeenautoRole = (role: Role) => !!role && LEENAUTO_READ_ROLES.includes(role);
