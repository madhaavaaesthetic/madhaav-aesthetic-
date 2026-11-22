/**
 * City × treatment pages that already rank on page 1 (OpenSEO local check, 21 Nov 2026). Their copy is left exactly as it
 * is: no local note, no extra FAQs. Remove a page from this list only with ranking data that says it needs work.
 */
export const RANKING_CITY_TREATMENTS = new Set([
  "berhampur/hair-loss-treatment", // #3
  "berhampur/hair-transplant", // #5
  "berhampur/laser-hair-reduction", // #8
  "thane/hair-loss-treatment", // #2
  "thane/hair-transplant", // #5
]);

/**
 * A lead paragraph that only this city's treatment page can have: local climate and water, the clinic's own facts and the
 * treatment's real numbers (from its stats). Written for the priority treatments that were outside page 1.
 * Facts only: nothing here about the clinic that isn't stated elsewhere on the site.
 */
export const CITY_TREATMENT_NOTES: Record<string, string> = {
  "berhampur/prp-hair-treatment":
    "In Berhampur's humid coastal weather the scalp stays oily, and fungal dandruff is a common hidden cause of hair fall here, so we check and treat the scalp before starting PRP. Each session takes 45–60 minutes with no downtime, and a course is usually 4–6 sessions a month apart, which suits patients travelling in from across Ganjam.",
  "berhampur/gfc-hair-treatment":
    "GFC uses growth factors concentrated from your own blood. Sessions take about 45 minutes, 4–6 weeks apart, so a course of 3–6 sessions needs only a handful of visits to our clinic in the BDA Complex at New Bus Stand, where every bus into Berhampur stops close by.",
  "berhampur/exosome-hair-treatment":
    "Exosome therapy needs no blood draw and a session takes about 40 minutes, so it suits Berhampur patients who would rather avoid one. In the city's humidity we pair it with care for an oily, dandruff-prone scalp, and a course is usually 3–4 sessions, 4–6 weeks apart.",
  "berhampur/hydrafacial":
    "Strong sun and humidity in Berhampur make tan, clogged pores and oily skin common. A Hydrafacial cleanses, extracts and hydrates in one 45–60 minute sitting with no downtime, and the clinic is open every day, so it is easy to book around work or a family function.",

  "thane/prp-hair-treatment":
    "Thane's long monsoon keeps scalps oily, and seasonal hair fall peaks from June to September, so PRP at our Naupada clinic starts with a scalp check. Sessions take 45–60 minutes with no downtime, and the clinic is about 1 km from Thane station, open every day with evening slots until 8 pm.",
  "thane/gfc-hair-treatment":
    "GFC uses growth factors concentrated from your own blood and suits Thane patients whose shedding spikes in the monsoon. A session takes about 45 minutes and a course is 3–6 sessions, 4–6 weeks apart, at our clinic opposite Naupada Police Station, a short walk from Thane station.",
  "thane/exosome-hair-treatment":
    "Exosome therapy needs no blood draw and takes about 40 minutes a session, which makes it easy to fit around a commute into Thane. A course is usually 3–4 sessions, 4–6 weeks apart, planned after a scalp examination at our Naupada clinic.",
  "thane/laser-hair-reduction":
    "Laser hair reduction ends the cycle of shaving and waxing, which in Thane's humid weather often leaves rashes and ingrown hairs. A course is 6–8 sessions, 4–6 weeks apart, with no downtime, at our Naupada clinic about 1 km from Thane station.",
  "thane/hydrafacial":
    "Commuting through Thane's traffic and pollution leaves skin dull and congested. A Hydrafacial cleanses and hydrates it in a 45–60 minute session with no downtime, and with the clinic about 1 km from Thane station and open every day, it fits after work in the 4–8 pm slot.",

  "bhiwadi/hair-loss-treatment":
    "In Bhiwadi, a lot of what looks like hair fall is breakage: very hard groundwater leaves mineral build-up that makes hair rough and brittle, and industrial dust adds stress to the scalp. Our trichologist examines the scalp and hair shaft to tell breakage from true shedding, then treats the cause. Free consultations run on Wednesdays (call ahead to confirm).",
  "bhiwadi/hair-transplant":
    "Hair transplant planning in Bhiwadi starts with a scalp examination and graft estimate at our clinic on Madhav Marg, and the procedure is performed by our hair transplant surgeon from Mumbai; we confirm the venue and date at your consultation. While the grafts heal, Bhiwadi's hard water and dust matter, so we advise filtered or boiled-and-cooled water for washing.",
  "bhiwadi/prp-hair-treatment":
    "PRP in Bhiwadi is paired with scalp care for dust and hard water, including a gentle scalp cleanse about 8 hours after each session. Sessions take 45–60 minutes, every 4 weeks, with no downtime, and you can start with a free Wednesday consultation (call ahead to confirm).",
  "bhiwadi/gfc-hair-treatment":
    "Several of our Bhiwadi Google reviews come from GFC patients. Where hard water is weakening the hair shaft, GFC sessions are combined with care that strengthens it; each session takes about 45 minutes, 4–6 weeks apart, at our clinic on Madhav Marg near the Alwar Bypass Road.",
  "bhiwadi/exosome-hair-treatment":
    "Exosome therapy needs no blood draw and takes about 40 minutes a session. For scalps stressed by Bhiwadi's dry air and industrial dust, sessions are paired with barrier-repair scalp care, and a course is usually 3–4 sessions, 4–6 weeks apart.",
  "bhiwadi/laser-hair-reduction":
    "Our Bhiwadi clinic has a dedicated laser suite. In Bhiwadi's strong sun and dry air, sessions are scheduled with extra barrier care and strict SPF to protect the skin, and a course is 6–8 sessions, 4–6 weeks apart, with no downtime.",
  "bhiwadi/hydrafacial":
    "Dry air, dust and industrial pollution in Bhiwadi dehydrate the skin and leave it dull. A Hydrafacial in our Bhiwadi treatment rooms cleanses and hydrates in 45–60 minutes with no downtime, and the clinic is only about 6 km from Dharuhera.",
};
