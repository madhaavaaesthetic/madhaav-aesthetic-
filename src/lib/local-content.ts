import type { Area, City, FAQ, Treatment } from "@/data/types";
import { getDoctor } from "@/data/doctors";
import { branchBySlug, site, type Branch } from "./site";
import { DESC_MAX, TITLE_MAX, fill, fit, lower, pick, pickMany } from "./utils";
import { searchFor } from "@/data/keywords";
import { CITY_TREATMENT_NOTES, RANKING_CITY_TREATMENTS } from "@/data/city-treatment-notes";

/** The name people actually search for: "Eczema Treatment", not "Eczema"; "Acne Treatment", not "Acne & Acne Scar Treatment". */
export function searchName(t: Treatment): string {
  const n = t.name.replace(/\s*\(.*?\)/g, "");
  if (!n.includes("&") && n.length <= 26) return n;
  return /(treatment|transplant|therapy|peel|removal|reduction|care|facial)$/i.test(t.shortName) ? t.shortName : `${t.shortName} Treatment`;
}

/** One clean cost sentence for meta descriptions, e.g. "Typical cost ₹3,000 – ₹8,000 per session." ("" when the cost is consultation-only). */
export function costLine(slug: string): string {
  const s = searchFor(slug);
  if (!s) return "";
  const r = s.cost.range;
  if (/^Consultation-based/i.test(r)) {
    const m = r.match(/typically (.+)$/);
    return m ? `Medicines typically ${m[1]}.` : "";
  }
  let x = r.split(" (")[0].split(";")[0].trim();
  if (!/\bper\b/.test(x)) x += ` ${s.cost.unit.split(" (")[0]}`;
  return `Typical cost ${x}.`;
}

const squash = (s: string) => s.replace(/\s+/g, " ").trim();

export const branchForCity = (city: City): Branch => branchBySlug(city.slug) ?? branchBySlug("bhiwadi")!;

const addressLine = (b: Branch) => `${b.street}, ${b.locality}, ${b.city}, ${b.region} ${b.postalCode}`;

const doctorNames = (t: Treatment) =>
  t.doctors
    .map((d) => getDoctor(d))
    .filter(Boolean)
    .map((d) => `${d!.name} (${d!.credentials})`)
    .join(" and ");

function vars(city: City, t?: Treatment, area?: Area): Record<string, string> {
  const b = branchForCity(city);
  return {
    city: city.name,
    cityFull: city.displayName,
    state: city.state,
    district: city.district,
    t: t?.name ?? "",
    ts: t?.shortName ?? "",
    tl: lower(t?.shortName ?? ""),
    area: area?.name ?? "",
    distance: area?.distance ?? "",
    route: area?.route ?? "",
    branch: b.label,
    address: addressLine(b),
    phone: b.phoneDisplay,
  };
}

/** A treatment's general FAQs minus any that don't fit the city's climate (no monsoon-humidity answers in dry Bhiwadi). */
export const faqsForClimate = (t: Treatment, city: City) => (city.climate === "dry" ? t.faqs.filter((f) => !/monsoon|humid/i.test(`${f.q} ${f.a}`)) : t.faqs);

/** Questions only a local patient asks: opening days, getting there, Bhiwadi's free consultation day, where surgery happens. */
function localFaqs(city: City, t: Treatment): FAQ[] {
  const b = branchForCity(city);
  const sn = lower(searchName(t));
  const out: FAQ[] = [
    {
      q: `Is ${sn} available on Sundays in ${city.name}?`,
      a: `Yes. The ${city.name} clinic is open Monday to Sunday, 10 am – 1 pm and 4 pm – 8 pm. Call ${b.phoneDisplay} or message us on WhatsApp to book.`,
    },
    {
      q: `How do I reach the clinic for ${sn} in ${city.name}?`,
      a: `${addressLine(b)}. ${city.reach.slice(0, 2).join("; ")}.`,
    },
  ];
  if (city.slug === "bhiwadi")
    out.push({ q: `Is there a free consultation for ${sn} in Bhiwadi?`, a: "Yes. The Bhiwadi clinic runs a free consultation on Wednesdays. Call ahead to confirm the current schedule and book your slot." });
  if (t.category === "hair-restoration")
    out.push(
      city.slug === "berhampur"
        ? { q: `Is the ${sn} done in Berhampur itself?`, a: "Yes. The Berhampur clinic has its own operation theatre, and FUE procedures are performed there by our hair transplant surgeon from Mumbai, so you don't need to travel out of the city." }
        : { q: `Where is the ${sn} done for ${city.name} patients?`, a: `Consultation, planning and pre- and post-operative care happen at the ${city.name} clinic. The procedure is performed by our hair transplant surgeon from Mumbai, and we confirm the venue and date at your consultation.` }
    );
  return out;
}

const CT_INTROS = [
  "Looking for {t} in {cityFull}? At Madhaav Aesthetic, {tl} begins with a proper diagnosis by a trichologist and dermatologist, not a sales pitch. We assess your concern, explain what is realistic, and build a plan around you.",
  "{t} in {city} at Madhaav Aesthetic is led by doctors, planned around you, and explained in plain language. Every patient starts with an examination so the treatment fits the cause, the stage and your goals.",
  "If you are searching for {tl} near you in {city}, {state}, this page explains how the treatment works at our clinic, who it suits, how many sessions or how much recovery to expect, and how to book.",
];

const CT_LOCAL_VERIFIED = [
  "Our {city} clinic at {address} is open seven days a week, with morning and evening slots, so treatment fits around work or college.",
  "You'll find us at {address}. The clinic is open every day from 10 am to 1 pm and 4 pm to 8 pm.",
];

const CT_LOCAL_REMOTE = [
  "We don't have a clinic inside {city} yet. Patients from {city} are seen at our {branch} clinic ({address}), and you can start with a WhatsApp consultation before you travel.",
  "{city} patients are welcome at our nearest clinic in {branch}. Share photos and your concern on WhatsApp first, and we'll tell you whether a visit makes sense.",
];

export function cityTreatmentContent(city: City, t: Treatment) {
  const v = vars(city, t);
  const seed = `${city.slug}/${t.slug}`;
  const verified = city.clinic.verified;
  const s = searchFor(t.slug);
  const b = branchForCity(city);
  const sn = searchName(t);
  const metaTitle = fit(
    TITLE_MAX,
    pick(seed + "title", [`Best ${sn} in ${city.name} – Cost & Reviews | Madhaav`, `${sn} in ${city.name}: Cost & Best Clinic | Madhaav`, `Best ${sn} in ${city.name} | Cost & Results`]),
    `Best ${sn} in ${city.name} | Madhaav`,
    `Best ${sn} in ${city.name}`,
    `${sn} in ${city.name}`
  );
  const where = `${city.displayName}${verified ? "" : " (seen at our Bhiwadi clinic)"}`;
  const cost = costLine(t.slug);
  const description = fit(
    DESC_MAX,
    squash(`Best ${lower(sn)} in ${where}. ${cost} ${b.rating.value}★ from ${b.rating.count} Google reviews · 0% EMI · Book on WhatsApp.`),
    squash(`Best ${lower(sn)} in ${where}. ${cost} ${b.rating.value}★ from ${b.rating.count} Google reviews · 0% EMI.`),
    squash(`Best ${lower(sn)} in ${city.name}. ${cost} ${b.rating.value}★ on Google · 0% EMI.`)
  );
  // Pages already ranking on page 1 keep their copy exactly as it was; the others lead with a city-specific note.
  const ranking = RANKING_CITY_TREATMENTS.has(seed);
  const note = ranking ? undefined : CITY_TREATMENT_NOTES[seed];
  const intro = [...(note ? [note] : []), fill(pick(seed, CT_INTROS), v), fill(pick(seed + "l", verified ? CT_LOCAL_VERIFIED : CT_LOCAL_REMOTE), v)];
  const localWhy = t.local[city.climate];
  const names = [city.name, ...city.aliases.filter((al) => al !== city.name).slice(0, 2)];
  const keywordsLine = [
    ...names.flatMap((n) => [`best ${lower(t.shortName)} in ${n}`, `${(s?.short[0] ?? t.keywords[0]).toLowerCase()} ${n}`]),
    `${lower(t.shortName)} near me`,
    `${lower(t.shortName)} cost in ${city.name}`,
    `${lower(t.shortName)} price in ${city.name}`,
    ...(s?.short ?? []).slice(0, 5),
    ...(s?.long ?? []).slice(0, 4),
    ...(s?.hinglish ?? []).slice(0, 2),
  ];
  const faqs: FAQ[] = [
    {
      q: `Which is the best clinic for ${lower(t.shortName)} in ${city.name}?`,
      a: `Madhaav Aesthetic is ${verified ? `rated ${b.rating.value}★ by ${b.rating.count} patients on Google in ${city.name}` : `rated ${b.rating.value}★ on Google at our Bhiwadi clinic, the nearest to ${city.name}`}. Every plan starts with a doctor-led diagnosis, ${t.category === "hair-restoration" ? "hair transplants are performed by a surgeon from Mumbai," : "treatments are supervised by our dermatology team,"} and you get a written quote with 0% EMI options.`,
    },
    {
      q: `Where can I get ${lower(t.shortName)} in ${city.name}?`,
      a: verified
        ? `At Madhaav Aesthetic, ${addressLine(branchForCity(city))}. Call ${v.phone} or message us on WhatsApp to book.`
        : `Patients from ${city.name} are treated at our ${v.branch} clinic, ${v.address}. Start with a WhatsApp consultation on +91 91160 04333.`,
    },
    {
      q: pick(seed + "cq", [`How much does ${lower(t.shortName)} cost in ${city.name}?`, `What is the price of ${lower(t.shortName)} in ${city.name}?`]),
      a: `${s ? `${t.name} typically costs ${s.cost.range} ${s.cost.unit} in India. ` : ""}Your exact price depends on ${s ? s.cost.factors.join(", ").toLowerCase() : "your assessment"}. You get a clear, written quote after your consultation in ${city.name}, and 0% EMI options are available.`,
    },
    { q: `Who performs ${lower(t.shortName)} at Madhaav?`, a: `${t.name} is planned and supervised by ${doctorNames(t)}.` },
    ...(ranking || !verified ? [] : localFaqs(city, t)),
    ...pickMany(seed + "f", faqsForClimate(t, city), 3),
  ];
  return { metaTitle, description, intro, localWhy, keywordsLine, faqs, h1: `Best ${t.name} in ${city.name}` };
}

const AREA_INTROS = [
  "Living in {area}? Madhaav Aesthetic is {distance} away, {route}. People from {area} come to us for hair fall, hair transplants and skin care with doctors who explain every step.",
  "For patients in {area}, our {branch} clinic is {distance} away, {route}. Here's what we offer, how to reach us, and answers to common questions.",
  "{area} is {areaAbout}. Patients from here visit Madhaav Aesthetic, {distance} away, for diagnosis-led hair and skin treatment.",
];

export function areaContent(city: City, area: Area) {
  const v: Record<string, string> = { ...vars(city, undefined, area), areaAbout: area.about };
  const seed = `${city.slug}/${area.slug}`;
  const metaTitle = fit(
    TITLE_MAX,
    pick(seed + "t", [`Best Hair Transplant & Skin Clinic near ${area.name} | Madhaav`, `Best Dermatologist & Hair Clinic near ${area.name} | Madhaav`, `Hair Transplant & Skin Doctor near ${area.name} | Madhaav`]),
    `Hair Transplant & Skin Clinic near ${area.name} | Madhaav`,
    `Best Hair & Skin Clinic near ${area.name} | Madhaav`,
    `Hair & Skin Clinic near ${area.name}`
  );
  const rating = branchForCity(city).rating.value;
  const description = fit(
    DESC_MAX,
    `Hair & skin clinic for ${area.name}: hair transplant, PRP & GFC for hair fall, laser hair removal and dermatology, ${area.distance} away in ${city.name}. ${rating}★ on Google.`,
    `Hair & skin clinic for ${area.name}: hair transplant, PRP & GFC for hair fall, laser and dermatology, ${area.distance} away. ${rating}★ on Google.`,
    `Hair transplant, hair fall and skin treatment for ${area.name}, ${area.distance} away. ${rating}★ on Google.`
  );
  const intro = [fill(pick(seed, AREA_INTROS), v), `${area.name} is ${area.about}. ${city.climateNote.split(". ")[0]}.`];
  const faqs: FAQ[] = [
    { q: `How far is Madhaav Aesthetic from ${area.name}?`, a: `Our ${v.branch} clinic is ${area.distance} from ${area.name}, ${area.route}. Address: ${v.address}.` },
    { q: `Is there a hair transplant clinic near ${area.name}?`, a: city.clinic.verified ? `Yes. Madhaav Aesthetic in ${city.name} offers consultation and FUE hair transplant planning, with procedures performed by our hair transplant surgeon from Mumbai.` : `Our nearest clinic for ${area.name} is in ${v.branch}. You can start with a WhatsApp consultation before you travel.` },
    { q: `What are the timings for patients from ${area.name}?`, a: `Every day, 10:00 am – 1:00 pm and 4:00 pm – 8:00 pm. Call ${v.phone} to book a slot that suits your commute.` },
    { q: `Do you treat skin problems for ${area.name} residents too?`, a: `Yes: acne, pigmentation, melasma, eczema, psoriasis and fungal infections, plus laser hair reduction, Hydrafacial and carbon peel.` },
  ];
  return { metaTitle, description, intro, faqs, h1: `Best hair & skin clinic near ${area.name}` };
}

export function areaTreatmentContent(city: City, area: Area, t: Treatment) {
  const v = vars(city, t, area);
  const seed = `${city.slug}/${area.slug}/${t.slug}`;
  const sn = searchName(t);
  const metaTitle = fit(TITLE_MAX, pick(seed, [`Best ${sn} near ${area.name} – Cost | Madhaav`, `${sn} near ${area.name}: Cost & Clinic | Madhaav`]), `Best ${sn} near ${area.name} | Madhaav`, `${sn} near ${area.name}`);
  const s = searchFor(t.slug);
  const description = fit(
    DESC_MAX,
    squash(`${sn} near ${area.name}, ${city.name}. ${costLine(t.slug)} Clinic ${area.distance} away · ${branchForCity(city).rating.value}★ Google rating · 0% EMI.`),
    squash(`${sn} near ${area.name}. ${costLine(t.slug)} Clinic ${area.distance} away · 0% EMI.`)
  );
  const intro = [
    fill(
      pick(seed + "i", [
        "If you live in or around {area} and are considering {tl}, Madhaav Aesthetic is {distance} away, {route}.",
        "Patients from {area} choose Madhaav Aesthetic for {tl} because care is doctor-led, explained honestly and planned around them. The clinic is {distance} away, {route}.",
        "{t} for {area}: our {branch} clinic is {distance} away, {route}, and open seven days a week.",
      ]),
      v
    ),
    t.intro[0],
  ];
  const faqs: FAQ[] = [
    { q: `Where is the nearest clinic for ${lower(t.shortName)} near ${area.name}?`, a: `Madhaav Aesthetic, ${v.address}, ${area.distance} from ${area.name}.` },
    ...(s ? [{ q: `What does ${lower(t.shortName)} cost near ${area.name}?`, a: `${t.name} typically costs ${s.cost.range} ${s.cost.unit}. The exact price depends on ${s.cost.factors.join(", ").toLowerCase()}. 0% EMI is available.` }] : []),
    ...pickMany(seed + "f", faqsForClimate(t, city), 4),
  ];
  return { metaTitle, description, intro, faqs, h1: `Best ${t.name} near ${area.name}` };
}

export function cityHubContent(city: City) {
  const alias = city.slug === "berhampur" ? " (Brahmapur)" : "";
  const r = branchForCity(city).rating;
  const metaTitle = city.clinic.verified
    ? fit(TITLE_MAX, `Best Hair Transplant & Skin Clinic in ${city.name}${alias} | Madhaav`, `Best Hair Transplant & Skin Clinic in ${city.name}${alias}`, `Best Hair Transplant & Skin Clinic in ${city.name}`)
    : fit(TITLE_MAX, `Hair Transplant & Skin Clinic for ${city.name} | Madhaav`, `Hair Transplant & Skin Clinic for ${city.name}`);
  const description = city.clinic.verified
    ? fit(
        DESC_MAX,
        `Best hair transplant & skin clinic in ${city.name}: FUE, PRP, GFC & QR678 for hair fall, laser hair removal, Hydrafacial, acne & pigmentation. ${r.value}★ (${r.count} reviews). Open daily.`,
        `Best hair transplant & skin clinic in ${city.name}: FUE, PRP, GFC & QR678 for hair fall, laser hair removal, acne & pigmentation. ${r.value}★ (${r.count} reviews). Open daily.`,
        `Best hair transplant & skin clinic in ${city.name}: FUE, PRP & GFC for hair fall, laser, acne & pigmentation care. ${r.value}★ (${r.count} reviews).`
      )
    : `Hair transplant and skin care for ${city.name} patients at our nearest clinic in Bhiwadi (about 1 hr via NH-48). WhatsApp consultations, 0% EMI, ${site.rating.value}★ rated.`;
  return { metaTitle, description, h1: city.clinic.verified ? `Best hair transplant & skin clinic in ${city.name}` : `Hair transplant & skin care for ${city.name}` };
}
