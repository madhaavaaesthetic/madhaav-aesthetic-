import type { Area, City, State } from "./types";

const a = (
  slug: string,
  name: string,
  kind: Area["kind"],
  distance: string,
  route: string,
  about: string,
  landmarks: string[],
  pin?: string
): Area => ({ slug, name, kind, distance, route, about, landmarks, pin });

export const cities: City[] = [
  {
    slug: "berhampur",
    name: "Berhampur",
    displayName: "Berhampur (Brahmapur)",
    aliases: ["Berhampur", "Brahmapur", "Behrampur", "Berhampur Odisha", "Ganjam"],
    state: "Odisha",
    stateSlug: "odisha",
    district: "Ganjam",
    climate: "humid",
    geo: { lat: 19.3129609, lng: 84.8023602 },
    pins: ["760001", "760002", "760003", "760004", "760005", "760008", "760010"],
    hero: "/images/clinic-reception.jpg",
    intro: [
      "Our flagship clinic sits in the BDA Complex at New Bus Stand, Aurobinda Nagar, one of the easiest addresses in Brahmapur to reach by bus, auto or car from anywhere in Ganjam district. This is where Madhaav Aesthetic began, and where Dr. Mannu Singgh sees patients for hair loss, hair transplant planning and skin concerns.",
      "Patients travel to us from across South Odisha, from Gopalpur and Chhatrapur on the coast to Aska, Bhanjanagar and Paralakhemundi inland, as well as from Ichchapuram and Srikakulam across the Andhra border. The clinic has its own operation theatre for FUE hair transplants, so you don't need to travel to Bhubaneswar, Visakhapatnam or Kolkata for the procedure.",
    ],
    climateNote:
      "Berhampur's coastal climate is hot and humid for most of the year, with a heavy monsoon. Humidity keeps the scalp oily and encourages fungal dandruff, which is a common hidden cause of hair fall here. Strong sun drives tan, pigmentation and melasma, and fungal skin infections peak between June and October.",
    waterNote:
      "Groundwater in parts of Ganjam can be hard, which leaves hair feeling rough after washing. A clarifying routine and conditioning help, and we cover this at consultation.",
    reach: [
      "Directly at the New Bus Stand: every OSRTC and private bus into Berhampur stops within a short walk",
      "About 3 km from Berhampur railway station by auto",
      "Ample two-wheeler parking around the BDA Complex",
    ],
    localTerms: [
      { lang: "Odia", terms: ["କେଶ ପ୍ରତିରୋପଣ (hair transplant)", "କେଶ ଝଡ଼ିବା ଚିକିତ୍ସା (hair fall treatment)", "ଚର୍ମ ରୋଗ ଚିକିତ୍ସା (skin disease treatment)", "PRP ଚିକିତ୍ସା"] },
      { lang: "Telugu", terms: ["జుట్టు మార్పిడి (hair transplant)", "జుట్టు రాలడం చికిత్స (hair fall treatment)"] },
    ],
    clinic: {
      verified: true,
      label: "Madhaav Aesthetic, Berhampur",
      street: "Room No. 36, BDA Complex, New Bus Stand",
      locality: "Aurobinda Nagar, Brahmapur",
      postalCode: "760004",
      note: "Flagship clinic with an operation theatre for FUE hair transplants.",
    },
    areas: [
      a("gandhi-nagar", "Gandhi Nagar", "locality", "about 2 km", "a short auto ride towards New Bus Stand", "one of Berhampur's busiest residential and market neighbourhoods", ["Gandhi Nagar main road", "Big Bazar area"], "760001"),
      a("gate-bazar", "Gate Bazar", "locality", "about 3 km", "via Main Road towards New Bus Stand", "the historic commercial heart of the old town", ["Gate Bazar market", "Thakurani temple area"]),
      a("bada-bazar", "Bada Bazar", "locality", "about 3.5 km", "through the old town to New Bus Stand", "Berhampur's traditional silk and jewellery market quarter", ["Bada Bazar market", "Silk weavers' lanes"], "760002"),
      a("ambapua", "Ambapua", "suburb", "about 5 km", "via Ambapua road and Giri Road", "a fast-growing residential area in the city's west", ["Ambapua square", "Engineering School Road side"], "760010"),
      a("lanjipalli", "Lanjipalli", "locality", "about 3 km", "via Lanjipalli main road", "a well-established residential neighbourhood close to the city centre", ["Lanjipalli square", "City hospital belt"], "760008"),
      a("gosaninuagaon", "Gosaninuagaon", "locality", "about 4 km", "via Gosaninuagaon main road", "a large residential and market area in north Berhampur", ["Gosaninuagaon market", "Bhapur area"], "760003"),
      a("kamapalli", "Kamapalli", "locality", "about 2.5 km", "a quick ride along the bus stand road", "a central neighbourhood close to the hospital and college belt", ["MKCG Medical College road", "Kamapalli square"]),
      a("giri-road", "Giri Road", "locality", "about 2 km", "straight down Giri Road", "a busy shopping street lined with clinics and stores", ["Giri Road market", "Courtpeta junction"]),
      a("courtpeta", "Courtpeta", "locality", "about 2.5 km", "via Courtpeta junction", "an administrative and residential pocket near the courts", ["District court area", "Courtpeta square"]),
      a("ankushpur", "Ankushpur", "suburb", "about 7 km", "via NH-16 towards the city", "an industrial and residential suburb on the city's edge", ["Ankushpur industrial estate"]),
      a("gopalpur", "Gopalpur-on-Sea", "town", "about 16 km", "along Gopalpur road (roughly 25 minutes)", "the seaside town south-east of Berhampur, where salt air and sun take a toll on hair and skin", ["Gopalpur beach", "Lighthouse"], "761002"),
      a("chhatrapur", "Chhatrapur", "town", "about 32 km", "via NH-16 (roughly 45 minutes)", "the headquarters of Ganjam district", ["Collectorate", "Chhatrapur station"], "761020"),
      a("hinjilicut", "Hinjilicut", "town", "about 25 km", "via the Aska road (roughly 40 minutes)", "a busy trading town north of Berhampur", ["Hinjilicut market"], "761102"),
      a("aska", "Aska", "town", "about 45 km", "via SH-22 (roughly 1 hour 10 minutes)", "a sugar-belt town in central Ganjam", ["Aska sugar factory area"], "761110"),
      a("digapahandi", "Digapahandi", "town", "about 32 km", "via the Digapahandi road (roughly 50 minutes)", "a growing town on the western side of the district", ["Digapahandi market"], "761012"),
      a("purushottampur", "Purushottampur", "town", "about 42 km", "via Chhatrapur and the Purushottampur road", "a temple town in northern Ganjam", ["Tara Tarini hill route"], "761018"),
      a("bhanjanagar", "Bhanjanagar", "town", "about 85 km", "via Aska (roughly 2 hours)", "a sub-divisional town in western Ganjam", ["Bhanjanagar dam"], "761126"),
      a("paralakhemundi", "Paralakhemundi", "town", "about 90 km", "via NH-326A (roughly 2 hours 15 minutes)", "the headquarters of neighbouring Gajapati district", ["Gajapati palace"], "761200"),
      a("ichchapuram", "Ichchapuram", "town", "about 28 km", "across the Andhra border via NH-16 (roughly 40 minutes)", "a border town in Srikakulam district, Andhra Pradesh", ["Ichchapuram market"], "532312"),
    ],
    faqs: [
      { q: "Where is Madhaav Aesthetic in Berhampur?", a: "Room No. 36, BDA Complex, New Bus Stand, Aurobinda Nagar, Brahmapur, Odisha 760004. It is a short walk from the bus bays and about 3 km from the railway station." },
      { q: "Is hair transplant surgery done in Berhampur itself?", a: "Yes. The Berhampur clinic has an operation theatre, and FUE procedures are performed there by our hair transplant surgeon from Mumbai, so you don't need to travel out of the city." },
      { q: "What are the clinic timings in Berhampur?", a: "Monday to Sunday, 10:00 am – 1:00 pm and 4:00 pm – 8:00 pm. Call or WhatsApp +91 91160 04333 to book a slot." },
      { q: "Do you treat patients from Gopalpur, Chhatrapur and Aska?", a: "Yes. A large share of our patients come from across Ganjam and Gajapati districts and the Andhra border. We can also schedule follow-ups to reduce how often you need to travel." },
      { q: "Is EMI available for a hair transplant in Berhampur?", a: "Yes. 0% EMI options are available through our finance partners, subject to approval." },
    ],
  },
  {
    slug: "thane",
    name: "Thane",
    displayName: "Thane West",
    aliases: ["Thane", "Thane West", "Naupada Thane", "Thane Mumbai"],
    state: "Maharashtra",
    stateSlug: "maharashtra",
    district: "Thane",
    climate: "humid",
    geo: { lat: 19.1890295, lng: 72.9678343 },
    pins: ["400601", "400602", "400604", "400606", "400607", "400610", "400615"],
    hero: "/images/thane-clinic-reception.jpg",
    intro: [
      "Our Thane West clinic is at Shop No. 5, Nakhwa Enclave, opposite Naupada Police Station in Vishnu Nagar. It's minutes from Thane station and easy to reach from Ghodbunder Road, Majiwada, Wagle Estate and the Eastern Express Highway.",
      "The clinic offers the full Madhaav programme: trichoscopy-led hair fall treatment, PRP, GFC, exosome and QR678 therapies, hair transplant planning with our surgeon from Mumbai, laser hair reduction, Hydrafacial and dermatology care for acne, pigmentation, eczema and fungal infections.",
    ],
    climateNote:
      "Thane's coastal humidity and long monsoon mean oily scalps, fungal dandruff and sweat-related skin problems are very common. Seasonal hair fall peaks from June to September. Commuting through traffic and pollution adds oxidative stress to skin and hair.",
    waterNote:
      "Chlorinated municipal water and borewell supply in some societies can dry out hair and skin. We give simple routines that protect the hair shaft and skin barrier.",
    reach: [
      "About 1 km from Thane railway station (west)",
      "Opposite Naupada Police Station, Vishnu Nagar",
      "Well connected from the Eastern Express Highway and Gokhale Road",
    ],
    localTerms: [
      { lang: "Marathi", terms: ["केस गळती उपचार (hair fall treatment)", "केस प्रत्यारोपण (hair transplant)", "त्वचा तज्ञ (skin specialist)"] },
      { lang: "Hindi", terms: ["हेयर ट्रांसप्लांट", "बाल झड़ने का इलाज", "त्वचा विशेषज्ञ"] },
    ],
    clinic: {
      verified: true,
      label: "Madhaav Aesthetic, Thane West",
      street: "Shop No. 5, Nakhwa Enclave, Opp. Naupada Police Station",
      locality: "Vishnu Nagar, Naupada, Thane West",
      postalCode: "400602",
      note: "Registered on India's Health Facility Registry (HFR ID IN2710050569).",
    },
    areas: [
      a("naupada", "Naupada", "locality", "under 500 m", "right here in Naupada, opposite the police station", "central Thane West's shopping and residential hub", ["Naupada Police Station", "Gokhale Road"], "400602"),
      a("panchpakhadi", "Panchpakhadi", "locality", "about 1.5 km", "via LBS Marg / Gokhale Road", "a leafy residential neighbourhood next to Naupada", ["Thane Municipal Corporation HQ", "Panchpakhadi junction"], "400602"),
      a("vartak-nagar", "Vartak Nagar", "locality", "about 3.5 km", "via Pokhran Road 1 and Gokhale Road", "a large residential neighbourhood along Pokhran Road", ["Vartak Nagar police station", "Devdaya Nagar"], "400606"),
      a("pokhran-road", "Pokhran Road", "locality", "about 4.5 km", "via Pokhran Road 2 towards Naupada", "a stretch of large residential complexes in Thane West", ["Upvan Lake", "Pokhran Road 2"], "400610"),
      a("majiwada", "Majiwada", "locality", "about 5 km", "via the Eastern Express Highway service road", "a junction neighbourhood on the Eastern Express Highway", ["Majiwada junction", "Viviana Mall"], "400601"),
      a("vasant-vihar", "Vasant Vihar", "locality", "about 5.5 km", "via Pokhran Road 2", "a planned residential township in Thane West", ["Vasant Vihar club", "Lodha Paradise"], "400610"),
      a("hiranandani-estate", "Hiranandani Estate", "locality", "about 8 km", "via Ghodbunder Road and Kapurbawdi", "a premium township on Ghodbunder Road", ["Hiranandani Estate", "Patlipada"], "400607"),
      a("manpada", "Manpada", "locality", "about 8 km", "via Ghodbunder Road", "a busy residential stretch on Ghodbunder Road", ["Tikuji-ni-wadi", "Manpada flyover"], "400610"),
      a("ghodbunder-road", "Ghodbunder Road", "locality", "about 9 km", "straight down Ghodbunder Road to Kapurbawdi and Naupada", "Thane's fastest-growing residential corridor", ["R Mall", "Kapurbawdi junction"], "400615"),
      a("kasarvadavali", "Kasarvadavali", "locality", "about 12 km", "via Ghodbunder Road", "a newer residential belt at the north end of Ghodbunder Road", ["Kasarvadavali junction", "Owale"], "400615"),
      a("kolshet-road", "Kolshet Road", "locality", "about 6 km", "via Balkum and Kapurbawdi", "a riverside residential zone near Balkum", ["Kolshet industrial area", "Balkum"], "400607"),
      a("wagle-estate", "Wagle Estate", "locality", "about 4 km", "via Road No. 16 and the Eastern Express Highway", "Thane's industrial-cum-IT hub", ["Wagle Estate IT parks", "Road No. 16"], "400604"),
      a("kalwa", "Kalwa", "suburb", "about 4 km", "across the Kalwa bridge into Thane West", "a dense suburb just across Thane creek", ["Kalwa station", "Kalwa bridge"], "400605"),
      a("mulund", "Mulund", "suburb", "about 6 km", "via LBS Marg or the Eastern Express Highway", "a Mumbai suburb right on Thane's border", ["Mulund check naka", "Mulund station"], "400080"),
      a("bhiwandi", "Bhiwandi", "city", "about 15 km", "via the Mumbai–Nashik Highway (NH-160) and Majiwada", "the powerloom and warehousing city north-east of Thane", ["Bhiwandi bypass", "Kalyan Naka"], "421302"),
      a("kalyan", "Kalyan", "city", "about 20 km", "via the Thane–Belapur–Kalyan road or local train to Thane", "a major city and rail junction east of Thane", ["Kalyan station", "Kalyan West"], "421301"),
      a("dombivli", "Dombivli", "city", "about 22 km", "by local train to Thane (about 25 minutes) or via Kalyan–Shil road", "a large residential city on the Central line", ["Dombivli station", "MIDC Dombivli"], "421201"),
    ],
    faqs: [
      { q: "Where is the Madhaav clinic in Thane West?", a: "Shop No. 5, Nakhwa Enclave, opposite Naupada Police Station, Vishnu Nagar, Naupada, Thane West 400602, about 1 km from Thane station." },
      { q: "Is hair transplant available in Thane?", a: "Consultation, hair transplant planning and pre- and post-operative care are available in Thane. The procedure is performed by our hair transplant surgeon from Mumbai, and we confirm the procedure venue and date at consultation." },
      { q: "What are the Thane clinic timings?", a: "Monday to Sunday, 10:00 am – 1:00 pm and 4:00 pm – 8:00 pm. Call +91 97697 65901 or WhatsApp +91 91160 04333." },
      { q: "Do you see patients from Ghodbunder Road, Kalyan and Bhiwandi?", a: "Yes. Patients regularly visit from Ghodbunder Road, Hiranandani Estate, Kalwa, Mulund, Bhiwandi, Kalyan and Dombivli." },
      { q: "Is the Thane clinic registered?", a: "Yes. The clinic is listed on India's Health Facility Registry (HFR ID IN2710050569)." },
    ],
  },
  {
    slug: "bhiwadi",
    name: "Bhiwadi",
    displayName: "Bhiwadi",
    aliases: ["Bhiwadi", "Bhiwari", "Bhiwadi Rajasthan", "Alwar", "Khairthal-Tijara", "UIT Bhiwadi"],
    state: "Rajasthan",
    stateSlug: "rajasthan",
    district: "Khairthal-Tijara",
    climate: "dry",
    geo: { lat: 28.2057328, lng: 76.8113928 },
    pins: ["301019", "301707"],
    hero: "/images/bhiwadi-clinic-reception.jpg",
    intro: [
      "Our Bhiwadi clinic is on the first floor of D-11, Madhav Marg, Bhagat Singh Colony, U.I.T., close to the Alwar Bypass Road. It serves Bhiwadi's residential sectors and industrial belt, and neighbouring Dharuhera, Rewari, Manesar and Gurugram across the Haryana border.",
      "The clinic has dedicated laser and treatment rooms for laser hair reduction, Hydrafacial and carbon peel, and offers the full hair programme: diagnosis, PRP, GFC, exosomes, QR678 and hair transplant planning with our surgeon from Mumbai. It is also the nearest Madhaav clinic for patients from Delhi NCR.",
    ],
    climateNote:
      "Bhiwadi's semi-arid climate brings scorching summers, cold dry winters and dusty air. Industrial pollution and particulate matter add oxidative stress to scalp and skin, and harsh sun drives tanning and pigmentation. Dry winters also flare up eczema and psoriasis.",
    waterNote:
      "Groundwater in the Bhiwadi–Alwar belt is often very hard and high in dissolved salts. Hard water leaves mineral build-up on hair, making it rough, tangled and prone to breakage, which many people mistake for hair fall. We explain the difference and how to protect your hair.",
    reach: [
      "On Madhav Marg in Bhagat Singh Colony, U.I.T., near the Alwar Bypass Road",
      "About 6 km from Dharuhera and around 45 km from Gurugram via NH-48",
      "Easy parking around the complex",
    ],
    localTerms: [{ lang: "Hindi", terms: ["हेयर ट्रांसप्लांट भिवाड़ी", "बाल झड़ने का इलाज", "त्वचा विशेषज्ञ", "पीआरपी ट्रीटमेंट"] }],
    clinic: {
      verified: true,
      label: "Madhaav Aesthetic, Bhiwadi",
      street: "First Floor, D-11, Madhav Marg, Bhagat Singh Colony",
      locality: "U.I.T., Bhiwadi",
      postalCode: "301019",
      note: "Dedicated laser suite and treatment rooms. The nearest Madhaav clinic for Delhi NCR.",
    },
    areas: [
      a("alwar-bypass-road", "Alwar Bypass Road", "locality", "about 1 km", "along the Alwar Bypass Road to Bhagat Singh Colony", "Bhiwadi's main commercial spine", ["Alwar Bypass", "Bhagat Singh Colony"], "301019"),
      a("uit-sectors", "UIT Sectors", "locality", "about 2 km", "via Madhav Marg", "the planned residential sectors of Bhiwadi's Urban Improvement Trust", ["UIT complex", "Sector parks"], "301019"),
      a("riico-industrial-area", "RIICO Industrial Area", "locality", "about 3 km", "via the Alwar Bypass Road", "one of North India's largest industrial clusters", ["RIICO Phase I–III", "Kaharani"], "301019"),
      a("tapukara", "Tapukara", "town", "about 12 km", "via the Bhiwadi–Tapukara road", "a fast-growing industrial town south of Bhiwadi", ["Tapukara industrial area"], "301707"),
      a("chopanki", "Chopanki", "town", "about 15 km", "via Tapukara road", "an industrial area with a growing residential population", ["Chopanki industrial area"], "301707"),
      a("khushkhera", "Khushkhera", "town", "about 18 km", "via Tapukara", "an industrial township on the road to Tijara", ["Khushkhera industrial area"], "301707"),
      a("tijara", "Tijara", "town", "about 35 km", "via the Bhiwadi–Tijara road (roughly 50 minutes)", "a historic town and the headquarters of the new Khairthal-Tijara district", ["Tijara fort", "Tijara Jain temple"], "301411"),
      a("neemrana", "Neemrana", "town", "about 45 km", "via NH-48 (roughly 1 hour)", "an industrial and heritage town on the Delhi–Jaipur highway", ["Neemrana Fort", "Japanese zone"], "301705"),
      a("dharuhera", "Dharuhera", "town", "about 6 km", "across the Haryana border via the Bhiwadi–Dharuhera road", "a twin industrial town on NH-48 in Haryana", ["Dharuhera chowk", "Hero plant area"], "123106"),
      a("rewari", "Rewari", "city", "about 35 km", "via NH-11 and Dharuhera (roughly 50 minutes)", "a district city in southern Haryana", ["Rewari station"], "123401"),
      a("manesar", "Manesar", "city", "about 30 km", "via NH-48 (roughly 40 minutes)", "Haryana's automotive and industrial hub", ["IMT Manesar"], "122050"),
      a("gurugram", "Gurugram", "city", "about 45 km", "via NH-48 (roughly 1 hour)", "the corporate city of Delhi NCR", ["Rajiv Chowk", "Sohna Road"], "122001"),
    ],
    faqs: [
      { q: "Where is the Madhaav clinic in Bhiwadi?", a: "First Floor, D-11, Madhav Marg, Bhagat Singh Colony, U.I.T., Bhiwadi, Rajasthan 301019, close to the Alwar Bypass Road." },
      { q: "What are the Bhiwadi clinic timings?", a: "Monday to Sunday, 10:00 am – 1:00 pm and 4:00 pm – 8:00 pm. Call +91 91160 04222 to book." },
      { q: "Does hard water in Bhiwadi cause hair fall?", a: "Hard water mainly causes dryness, tangling and breakage, which can look like hair fall. True shedding from the root has other causes, such as genetics, deficiencies or hormones, and needs diagnosis. We check for both." },
      { q: "Do you see patients from Dharuhera, Rewari and Gurugram?", a: "Yes. Many patients come from Dharuhera, Rewari, Manesar, Gurugram and South Delhi." },
      { q: "Is there a free consultation day?", a: "The clinic runs a free consultation on Wednesdays. Call ahead to confirm the current schedule and book your slot." },
    ],
  },
  {
    slug: "new-delhi",
    name: "New Delhi",
    displayName: "New Delhi",
    aliases: ["New Delhi", "Delhi", "South Delhi", "Delhi NCR"],
    state: "Delhi",
    stateSlug: "delhi",
    district: "New Delhi",
    climate: "dry",
    geo: { lat: 28.6139, lng: 77.209 },
    pins: ["110001", "110016", "110017", "110024", "110048", "110070", "110075"],
    hero: "/images/brand-hair-clinic-scene.jpg",
    intro: [
      "Madhaav Aesthetic sees patients from across New Delhi and Delhi NCR. We don't yet have a clinic inside Delhi. Our nearest clinic is in Bhiwadi, about an hour from South-West Delhi and Gurugram via NH-48, and many Delhi patients plan their hair transplant or treatment course there.",
      "You can start with a WhatsApp or phone consultation: share your concern and a few photos, get an initial opinion and a graft or session estimate, and then book a visit to Bhiwadi for the examination and procedure. Follow-ups can often be done remotely.",
    ],
    climateNote:
      "Delhi's extremes, with scorching summers, humid monsoons and cold, dry winters, together with some of the country's highest air pollution, put real stress on scalp and skin. Pollution particles and oxidative stress worsen hair fall, dullness, acne and pigmentation, and winter dryness flares eczema and psoriasis.",
    waterNote:
      "Hard groundwater and RO-reject water in many Delhi neighbourhoods leave mineral deposits on hair and scalp, causing roughness and breakage. Chelating and conditioning routines help.",
    reach: [
      "Bhiwadi clinic: about 60–75 km from South and South-West Delhi via NH-48",
      "About 1 hour from Gurugram and IGI Airport in normal traffic",
      "WhatsApp and video consultations available before you travel",
    ],
    localTerms: [{ lang: "Hindi", terms: ["हेयर ट्रांसप्लांट दिल्ली", "बाल झड़ने का इलाज", "गंजेपन का इलाज", "त्वचा विशेषज्ञ दिल्ली"] }],
    clinic: {
      verified: false,
      label: "Nearest clinic: Madhaav Aesthetic, Bhiwadi",
      note: "Patients from Delhi are seen at our Bhiwadi clinic (about 1 hour via NH-48). WhatsApp and video consultations are available before you travel.",
    },
    areas: [
      a("saket", "Saket", "locality", "about 65 km", "to our Bhiwadi clinic via MG Road and NH-48", "a South Delhi residential and retail hub", ["Select Citywalk", "Saket metro"], "110017"),
      a("malviya-nagar", "Malviya Nagar", "locality", "about 65 km", "to our Bhiwadi clinic via Aurobindo Marg and NH-48", "a busy South Delhi neighbourhood", ["Malviya Nagar market"], "110017"),
      a("hauz-khas", "Hauz Khas", "locality", "about 65 km", "to our Bhiwadi clinic via Outer Ring Road and NH-48", "a South Delhi residential and cultural district", ["Hauz Khas Village", "Green Park"], "110016"),
      a("greater-kailash", "Greater Kailash", "locality", "about 70 km", "to our Bhiwadi clinic via Outer Ring Road and NH-48", "an upmarket South Delhi neighbourhood", ["M Block market", "GK-II"], "110048"),
      a("lajpat-nagar", "Lajpat Nagar", "locality", "about 72 km", "to our Bhiwadi clinic via Ring Road and NH-48", "one of Delhi's busiest shopping districts", ["Central Market", "Lajpat Nagar metro"], "110024"),
      a("south-extension", "South Extension", "locality", "about 72 km", "to our Bhiwadi clinic via Ring Road and NH-48", "a central South Delhi commercial area", ["South Ex Part I & II"], "110049"),
      a("defence-colony", "Defence Colony", "locality", "about 72 km", "to our Bhiwadi clinic via Ring Road and NH-48", "a leafy South Delhi residential colony", ["Defence Colony market"], "110024"),
      a("vasant-kunj", "Vasant Kunj", "locality", "about 58 km", "to our Bhiwadi clinic via Nelson Mandela Marg and NH-48", "a South-West Delhi residential area near the airport", ["Ambience Mall Vasant Kunj"], "110070"),
      a("mahipalpur", "Mahipalpur", "locality", "about 55 km", "to our Bhiwadi clinic directly via NH-48", "the hotel and residential belt next to IGI Airport", ["IGI Airport", "Aerocity"], "110037"),
      a("dwarka", "Dwarka", "locality", "about 65 km", "to our Bhiwadi clinic via the Dwarka Expressway and NH-48", "Delhi's largest planned sub-city", ["Dwarka Sector 21", "Dwarka Expressway"], "110075"),
      a("janakpuri", "Janakpuri", "locality", "about 75 km", "to our Bhiwadi clinic via the Dwarka Expressway and NH-48", "a large West Delhi residential district", ["Janakpuri District Centre"], "110058"),
      a("rajouri-garden", "Rajouri Garden", "locality", "about 80 km", "to our Bhiwadi clinic via Ring Road and NH-48", "a West Delhi shopping and residential hub", ["Rajouri Garden market"], "110027"),
      a("karol-bagh", "Karol Bagh", "locality", "about 80 km", "to our Bhiwadi clinic via Dhaula Kuan and NH-48", "a historic central Delhi market district", ["Ajmal Khan Road"], "110005"),
      a("connaught-place", "Connaught Place", "locality", "about 75 km", "to our Bhiwadi clinic via Dhaula Kuan and NH-48", "the commercial heart of New Delhi", ["Rajiv Chowk", "Janpath"], "110001"),
    ],
    faqs: [
      { q: "Does Madhaav Aesthetic have a clinic in New Delhi?", a: "Not yet. Delhi patients are seen at our Bhiwadi clinic, about an hour via NH-48 from South-West Delhi and Gurugram. You can start with a WhatsApp or video consultation." },
      { q: "Can I get a hair transplant estimate online from Delhi?", a: "Yes. Send clear photos of your hairline, crown and the back of your head on WhatsApp to get an initial graft estimate. The final plan is made after an in-person scalp examination." },
      { q: "Does Delhi's pollution cause hair fall?", a: "Pollution adds oxidative stress and scalp inflammation, which can worsen shedding, especially when combined with deficiencies, stress or genetic thinning. We investigate the underlying cause." },
      { q: "How do I reach the Bhiwadi clinic from Delhi?", a: "Take NH-48 (the Delhi–Jaipur highway) past Gurugram and Manesar to Dharuhera, then turn towards Bhiwadi. The clinic is on Madhav Marg, Bhagat Singh Colony, U.I.T." },
    ],
  },
];

export const states: State[] = [
  { slug: "odisha", name: "Odisha", intro: "Hair transplant and dermatology care for South Odisha from our flagship Berhampur clinic, serving Ganjam, Gajapati and the Andhra border.", cities: ["berhampur"] },
  { slug: "maharashtra", name: "Maharashtra", intro: "Our Thane West clinic in Naupada serves Thane, Ghodbunder Road, Kalwa, Mulund, Bhiwandi, Kalyan and Dombivli.", cities: ["thane"] },
  { slug: "rajasthan", name: "Rajasthan", intro: "Our Bhiwadi clinic serves the Bhiwadi–Tapukara–Neemrana industrial belt, Khairthal-Tijara and Alwar districts, and neighbouring Haryana.", cities: ["bhiwadi"] },
  { slug: "delhi", name: "Delhi NCR", intro: "Delhi and NCR patients are seen at our Bhiwadi clinic, about an hour via NH-48, with WhatsApp and video consultations before you travel.", cities: ["new-delhi"] },
];

/**
 * Areas that get an indexable page: towns and cities with their own search demand that are a realistic trip to a clinic.
 * Each carries a short local note so its page says something no other page does. Every other area page stays live
 * for visitors and internal links but is noindexed, so near-identical pages don't dilute the site in Google.
 */
const AREA_NOTES: Record<string, string> = {
  "berhampur/gopalpur":
    "Gopalpur's sea breeze carries salt, and the beach sun is strong all year, so dry, sun-damaged hair, tanning and pigmentation are common concerns here. The drive along Gopalpur road takes about 25 minutes, so a consultation and a PRP or GFC session fit easily into one morning.",
  "berhampur/chhatrapur":
    "Chhatrapur, the Ganjam district headquarters, is about 45 minutes away on NH-16. The clinic is open every day, Sundays included, with evening slots until 8 pm, so people who work in Chhatrapur can come after office hours or at the weekend.",
  "berhampur/hinjilicut":
    "Hinjilicut is about 40 minutes away on the Aska road. Hair fall consultations, PRP and GFC sessions, laser and skin treatments need no hospital stay, so you travel back home the same day.",
  "berhampur/aska":
    "Aska is a little over an hour away via SH-22. A hair transplant takes most of a day, so it helps to come with a family member from Aska or the surrounding sugar-belt villages, and we space follow-up visits to keep travel to a minimum.",
  "berhampur/bhanjanagar":
    "From Bhanjanagar the clinic is about two hours away via Aska. Our Berhampur clinic has its own operation theatre for FUE hair transplants, so patients from western Ganjam don't need to travel to Bhubaneswar for the procedure.",
  "berhampur/paralakhemundi":
    "Paralakhemundi and the rest of Gajapati district are about 2 hours 15 minutes away via NH-326A. Send photos on WhatsApp first for an initial opinion, and plan a single visit for the examination, with follow-ups spaced out where possible.",
  "berhampur/ichchapuram":
    "Ichchapuram is just across the Andhra border, about 40 minutes away on NH-16, and many of our patients come from Srikakulam district. Hair transplants are done in Berhampur itself, so there's no need to go to Visakhapatnam.",
  "thane/ghodbunder-road":
    "Ghodbunder Road is about 9 km from the clinic, straight down to Kapurbawdi junction and Naupada. With traffic at its worst in the morning, many patients from the corridor's high-rise societies book our evening slots between 4 and 8 pm.",
  "thane/hiranandani-estate":
    "Hiranandani Estate is about 8 km away via Ghodbunder Road and Kapurbawdi. Hydrafacial, laser hair reduction and PRP sessions take under an hour, so they fit around a working day.",
  "thane/kalwa":
    "Kalwa is one stop from Thane on the Central line, and the clinic is about 1 km from Thane station's west side. By road it is about 4 km across the Kalwa bridge.",
  "thane/mulund":
    "Mulund sits right on Thane's border, one stop before Thane on the Central line, and about 6 km by road via LBS Marg or the Eastern Express Highway. For most of Mulund, Thane West is closer than central Mumbai.",
  "thane/bhiwandi":
    "Bhiwandi is about 15 km away via the Mumbai–Nashik Highway and Majiwada. Heat, sweat and fine dust from the powerloom and warehousing belt are hard on the scalp and skin, which often shows up as oily-scalp hair fall and fungal skin infections.",
  "thane/kalyan":
    "Kalyan is about 20 km away, and a direct local train to Thane is usually the quickest route; the clinic is about 1 km from Thane station's west side. Morning and evening slots are open every day of the week.",
  "thane/dombivli":
    "From Dombivli, the local train to Thane takes about 25 minutes, and the clinic is about 1 km from Thane station's west side. Patients can come in for a consultation before or after work.",
  "bhiwadi/dharuhera":
    "Dharuhera is Bhiwadi's twin town across the Haryana border, only about 6 km away, and many of our Bhiwadi patients come from here. Hard groundwater and industrial dust along the NH-48 belt are common reasons for dry, breaking hair and dull skin.",
  "bhiwadi/tapukara":
    "Tapukara is about 12 km away on the Bhiwadi–Tapukara road. The clinic is open every day with morning and evening slots, which suits people working shifts in the Tapukara industrial area.",
  "bhiwadi/neemrana":
    "Neemrana is about an hour away on NH-48 (the Delhi–Jaipur highway). Patients from Neemrana and nearby Behror can start with a WhatsApp consultation, then plan one visit for examination and treatment.",
  "bhiwadi/tijara":
    "Tijara, the headquarters of the new Khairthal-Tijara district, is about 50 minutes away on the Bhiwadi–Tijara road. Dry summers, cold winters and hard water make scalp dryness, dandruff and eczema flare-ups common here.",
  "bhiwadi/rewari":
    "Rewari is about 50 minutes away via NH-11 and Dharuhera. Bhiwadi is closer to Rewari than Gurugram is, and the clinic runs a free consultation day on Wednesdays (call ahead to confirm).",
  "bhiwadi/manesar":
    "Manesar is about 40 minutes away on NH-48. For people working shifts at IMT Manesar, the clinic's daily morning and evening slots make it easier to fit treatment around work.",
};

export const areaNote = (city: City, area: Area) => AREA_NOTES[`${city.slug}/${area.slug}`];
/** Area hub pages Google should index (see AREA_NOTES). Area × treatment pages are never indexed. */
export const isAreaIndexed = (city: City, area: Area) => Boolean(areaNote(city, area));
/**
 * Area × treatment pages are noindexed, except these, which already earned clicks or impressions in Search Console.
 * Add a page here when Search Console shows it pulling its weight.
 */
const INDEXED_AREA_TREATMENTS = new Set(["berhampur/giri-road/hair-transplant"]);
export const isAreaTreatmentIndexed = (city: City, area: Area, treatmentSlug: string) => INDEXED_AREA_TREATMENTS.has(`${city.slug}/${area.slug}/${treatmentSlug}`);
/** City × treatment pages are indexed only where there is a real clinic. */
export const isCityTreatmentIndexed = (city: City) => city.clinic.verified;

export const cityMap = new Map(cities.map((c) => [c.slug, c]));
export const getCity = (slug: string) => cityMap.get(slug);
export const getState = (slug: string) => states.find((s) => s.slug === slug);
export const getArea = (city: City, slug: string) => city.areas.find((x) => x.slug === slug);
