// Final Post-Event Landing Page Content for BRAND R.COMM Season 4 (2026)
// Items marked [TO BE ADDED] / [TO BE UPDATED] can be plugged in right here as assets arrive.

export const heroMeta = {
  editionBadge: "FOURTH EDITION • POST EVENT RECAP",
  // BRC 2026 Logo
  logo: "/seasons/season-4/logos/brc-2026-logo.webp",
  navLogo: "/seasons/season-4/logos/brand-r-comm-logo.webp",
  // Season 4 hero stage group photo
  heroBg: "/seasons/season-4/hero/hero-season-4.webp",
  headline: "From innovation to adoption: the next generation of Indian agriculture.",
  description:
    "BRAND R.Comm 2026 brought policymakers, scientists and India's leading agri-input companies together to answer one question: how does innovation actually reach the farmer? From soil and seed to crop protection, biologicals, fertilisers and AI, the summit explored how clear, credible communication turns new science into real adoption.",
  event: "BRAND R.Comm Summit & Awards",
  venue: "Holiday Inn, Aerocity, New Delhi",
  date: "4 December 2026",
  // After Event Report PDF
  reportUrl: "/seasons/season-4/docs/BRC-2026-After-Event-Report.pdf",
  reportLabel: "After Event Report",
};

export const themeContent = {
  eyebrow: "The Theme",
  heading: "The Next Generation of Indian Agriculture: From Innovation to Adoption",
  paragraphs: [
    "The inaugural session set the larger context for the day by looking at where Indian agriculture is heading and what it will take to move from innovation to meaningful adoption. Technology, sustainability, farmer needs, policy and industry participation were all part of the opening conversation.",
    "The day then moved through four sectoral panels (soil and seed, crop protection, biologicals and fertilisers), followed by a CEO Roundtable on the future of agri-communication. It ended with the Gala Awards Night, recognising the people and companies driving change.",
  ],
  // [TO BE UPDATED from event recording]
  quote: {
    text: "In this digital era, communication must reach the right person at the right time — the transfer of knowledge from lab to land is essential for our progress.",
    author: "Mr. Amit Khare",
    role: "Founder & Managing Partner, Snail Integral",
    image: "/seasons/season-4/founder/Mr. Amit BK Khare.webp",
  },
  // Season 4 inaugural stage photo
  stagePhoto: "/seasons/season-4/hero/theme-stage-season-4.webp",
};

export const stats = [
  { value: "6", label: "STAGE SESSIONS", icon: "Mic" },
  { value: "50+", label: "INDUSTRY SPEAKERS", icon: "Users" },
  { value: "30+", label: "AWARDS CONFERRED", icon: "Award" },
  { value: "30+", label: "SPONSORS & PARTNERS", icon: "Handshake" },
];

export const sessions = [
  {
    tag: "INAUGURAL",
    title: "The Next Generation of Indian Agriculture: From Innovation to Adoption",
    description:
      "Set the direction for the day across technology, sustainability, farmer needs and policy.",
    image: "/seasons/season-4/on-the-day/inaugural-session.webp",
    hasVideo: false,
  },
  {
    tag: "PANEL 01",
    title: "Soil & Seed: The Foundation of Agriculture",
    description:
      "Moving from soil reports to soil management, and building farmer trust in seed quality and climate-resilient seeds.",
    image: "/seasons/season-4/on-the-day/panel-01.webp",
    videoUrl: "", // [TO BE ADDED: YouTube link]
    hasVideo: true,
  },
  {
    tag: "PANEL 02",
    title: "Crop Protection & Beyond: Productivity with Responsibility",
    description:
      "Quality, affordability, stewardship and whether India's approval ecosystem is ready for next-generation inputs.",
    image: "/seasons/season-4/on-the-day/panel-02.webp",
    videoUrl: "", // [TO BE ADDED: YouTube link]
    hasVideo: true,
  },
  {
    tag: "PANEL 03",
    title: "Biological Solutions & Regulatory Frameworks: Beyond Biologicals",
    description:
      "Efficacy validation, regulation and the path from promising innovation to global scale.",
    image: "/seasons/season-4/on-the-day/panel-03.webp",
    videoUrl: "", // [TO BE ADDED: YouTube link]
    hasVideo: true,
  },
  {
    tag: "PANEL 04",
    title: "Chemical Fertilizers & the Future of Crop Nutrition",
    description:
      "Nutrient-use efficiency, balanced fertilisation, pricing and the next decade of crop nutrition.",
    image: "/seasons/season-4/on-the-day/panel-04.webp",
    videoUrl: "", // [TO BE ADDED: YouTube link]
    hasVideo: true,
  },
  {
    tag: "CEO PANEL",
    title: "The Future of Agri-Communication: From Information to Intelligence",
    description:
      "Six sector conversations linked by AI, communication, trust and adoption.",
    image: "/seasons/season-4/on-the-day/ceo-panel.webp",
    videoUrl: "", // [TO BE ADDED: YouTube link]
    hasVideo: true,
  },
];

export const brandPresentations = [
  {
    company: "Trishul BioTech",
    presenter: "Dr. Suresh MR",
    designation: "Global Strategy Lead",
    images: [
      {
        src: "/seasons/season-4/speakers/Dr_Suresh_MR.webp?v=2",
        alt: "Dr. Suresh MR",
      },
    ],
  },
  {
    company: "SnailsConnect",
    presenter: "Ms. Arti Khare & Mr. Sanjeev Srivastava",
    designation: "Founder & Director • CTO",
    images: [
      {
        src: "/seasons/season-4/speakers/Ms_Arti_Khare.webp?v=2",
        alt: "Ms. Arti Khare",
      },
      {
        src: "/seasons/season-4/speakers/Mr_Sanjeev_Srivastava.webp?v=2",
        alt: "Mr. Sanjeev Srivastava",
      },
    ],
  },
  {
    company: "Thakar Chemicals Limited",
    presenter: "Mr. Sumit Gupta",
    designation: "Director, Project",
    images: [
      {
        src: "/seasons/season-4/speakers/Mr_Sumit_Gupta.webp?v=2",
        alt: "Mr. Sumit Gupta",
      },
    ],
  },
  {
    company: "Fenton Chemicals Pvt. Ltd.",
    presenter: "Mr. Arpit Jain",
    designation: "Director",
    images: [
      {
        src: "/seasons/season-4/speakers/Mr_Arpit_Jain.webp?v=2",
        alt: "Mr. Arpit Jain",
      },
    ],
  },
];

// 50 speakers grouped by panel (all 50 with transparent WebP portraits)
export const speakerGroups = [
  {
    groupTitle: "Inaugural Session",
    speakers: [
      {
        name: "Mr. Amit Khare",
        designation: "Founder & Managing Partner",
        company: "Snail Integral",
        image: "/seasons/season-4/speakers/Mr_Amit_Khare.webp?v=2",
      },
      {
        name: "Prof. Arvind Kumar",
        designation: "Former Vice Chancellor",
        company: "RLBCAU, Jhansi",
        image: "/seasons/season-4/speakers/Prof_Arvind_Kumar.webp?v=2",
      },
      {
        name: "Prof. RB Singh",
        designation: "Former Chancellor",
        company: "CAU Imphal",
        image: "/seasons/season-4/speakers/Prof_RB_Singh.webp?v=2",
      },
      {
        name: "Mr. Deepak Shah",
        designation: "Chairman & Managing Director",
        company: "SML Limited",
        image: "/seasons/season-4/speakers/Mr_Deepak_Shah.webp?v=2",
      },
      {
        name: "Dr. Sanjay Nagi",
        designation: "Founder & MD",
        company: "Market Insights Consultants",
        image: "/seasons/season-4/speakers/Dr_Sanjay_Nagi.webp?v=2",
      },
    ],
  },
  {
    groupTitle: "Panel 01: Soil & Seed",
    speakers: [
      {
        name: "Ms. Sandeepa Kanitkar (Moderator)",
        designation: "MD",
        company: "Kan Biosys",
        image: "/seasons/season-4/speakers/Ms_Sandeepa_Kanitkar.webp?v=2",
      },
      {
        name: "Mr. Rahul Pagar",
        designation: "Country General Manager",
        company: "East West Seed",
        image: "/seasons/season-4/speakers/Mr_Rahul_Pagar.webp?v=2",
      },
      {
        name: "Dr. KRK Reddy",
        designation: "Founder & Managing Director",
        company: "Sri BioAesthetics Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Dr_KRK_Reddy.webp?v=2",
      },
      {
        name: "Mr. Mrinmoy Choudhury",
        designation: "Marketing Director",
        company: "Savannah Seeds Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Mr_Mrinmoy_Choudhury.webp?v=2",
      },
      {
        name: "Mr. Debabrata Sarkar",
        designation: "President APAC",
        company: "AlgaEnergy",
        image: "/seasons/season-4/speakers/Mr_Debabrata_Sarkar.webp?v=2",
      },
      {
        name: "Dr. John Peter",
        designation: "CMD",
        company: "Varsha Bioscience and Technology Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Dr_John_Peter.webp?v=2",
      },
      {
        name: "Mr. Srinivasa Kumar Karavadi",
        designation: "Partner",
        company: "INERA",
        image: "/seasons/season-4/speakers/Mr_Srinivasa_Kumar_Karavadi.webp?v=2",
      },
      {
        name: "CAS Naidu",
        designation: "National Business Head (B2C)",
        company: "INERA",
        image: "/seasons/season-4/speakers/Mr_CAS_Naidu.webp?v=2",
      },
      {
        name: "Mr. J Roger Mathew",
        designation: "Director",
        company: "Varsha Bioscience and Technology Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Mr_J_Roger_Mathew.webp?v=2",
      },
    ],
  },
  {
    groupTitle: "Panel 02: Crop Protection and Beyond",
    speakers: [
      {
        name: "Ms. Komal Shah Bhukhanwala (Moderator)",
        designation: "Executive Director",
        company: "SML Limited",
        image: "/seasons/season-4/speakers/Ms_Komal_Shah_Bhukhanwala.webp?v=2",
      },
      {
        name: "Mr. Dharmesh Gupta",
        designation: "Managing Director",
        company: "Dhanesha Crop Science Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Mr_Dharmesh_Gupta.webp?v=2",
      },
      {
        name: "Mr. Amit Kumar Singh",
        designation: "Head Strategic Marketing, India & Global",
        company: "Indofil Industries Limited",
        image: "/seasons/season-4/speakers/Mr_Amit_Kumar_Singh.webp?v=2",
      },
      {
        name: "Mr. Ravi Hegde",
        designation: "Global Regulatory Head, Product Registrations",
        company: "UPL",
        image: "/seasons/season-4/speakers/Mr_Ravi_Hegde.webp?v=2",
      },
      {
        name: "Mr. Sushil Kumar Bahuguna",
        designation: "Commercial Leader, IMEA",
        company: "Momentive",
        image: "/seasons/season-4/speakers/Mr_Sushil_Kumar_Bahuguna.webp?v=2",
      },
      {
        name: "Mr. Satish Tiwari",
        designation: "Vice President, Sales & Marketing",
        company: "Heranba Industries Limited",
        image: "/seasons/season-4/speakers/Mr_Satish_Tiwari.webp?v=2",
      },
      {
        name: "Mr. Harish Mehta",
        designation: "Sr. Advisor",
        company: "Crop Care Federation of India (CCFI)",
        image: "/seasons/season-4/speakers/Mr_Harish_Mehta.webp?v=2",
      },
    ],
  },
  {
    groupTitle: "Panel 03: Biological Solutions & Regulatory Frameworks",
    speakers: [
      {
        name: "Mr. Vipin Saini (Moderator)",
        designation: "CEO",
        company: "BASAI",
        image: "/seasons/season-4/speakers/Mr_Vipin_Saini.webp?v=2",
      },
      {
        name: "Dr. Abhijit A. Pujari",
        designation: "Managing Director",
        company: "EpiLogic India Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Dr_Abhijit_A_Pujari.webp?v=2",
      },
      {
        name: "Dr. Asaithambi Manickam",
        designation: "Founder & CEO",
        company: "Miyabi Agroscience",
        image: "/seasons/season-4/speakers/Dr_Asaithambi_Manickam.webp?v=2",
      },
      {
        name: "Dr. Shailendra Singh",
        designation: "COO",
        company: "Zydex Industries",
        image: "/seasons/season-4/speakers/Dr_Shailendra_Singh.webp?v=2",
      },
      {
        name: "Dr. Rajeev Dwivedi",
        designation: "Business Leader, Plant Health, South Asia",
        company: "Novonesis",
        image: "/seasons/season-4/speakers/Dr_Rajeev_Dwivedi.webp?v=2",
      },
      {
        name: "Ms. Kalyani Narayanan",
        designation: "VP",
        company: "T. Stanes & Company Limited",
        image: "/seasons/season-4/speakers/Ms_Kalyani_Narayanan.webp?v=2",
      },
      {
        name: "Mr. Bernhard Stormyr",
        designation: "VP, Sustainability Governance",
        company: "Yara International ASA",
        image: "/seasons/season-4/speakers/Mr_Bernhard_Stormyr.webp?v=2",
      },
      {
        name: "Mr. Gijs Manneveld",
        designation: "Managing Director",
        company: "EpiLogic GmbH, Germany",
        image: "/seasons/season-4/speakers/Mr_Gijs_Manneveld.webp?v=2",
      },
    ],
  },
  {
    groupTitle: "Panel 04: Chemical Fertilizers & the Future of Crop Nutrition",
    speakers: [
      {
        name: "Mr. Pravin Shinde (Moderator)",
        designation: "Director & CEO, International Business",
        company: "SAR Agro Industries Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Mr_Pravin_Shinde.webp?v=2",
      },
      {
        name: "Mr. Amit Chugh",
        designation: "CEO & Director",
        company: "HPM Chemicals & Fertilizers Ltd.",
        image: "/seasons/season-4/speakers/Mr_Amit_Chugh.webp?v=2",
      },
      {
        name: "Dr. Rajendra Pratap Singh",
        designation: "Managing Director",
        company: "COMPO EXPERT India",
        image: "/seasons/season-4/speakers/Dr_Rajendra_Pratap_Singh.webp?v=2",
      },
      {
        name: "Ms. Vaishali Chopra",
        designation: "Head, Public Affairs and Communications",
        company: "Yara International",
        image: "/seasons/season-4/speakers/Ms_Vaishali_Chopra.webp?v=2",
      },
      {
        name: "Mr. Sameer Pathare",
        designation: "Founder & MD",
        company: "Swaroop Agri Sciences Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Mr_Sameer_Pathare.webp?v=2",
      },
      {
        name: "Mr. Kiran Antre",
        designation: "Founder & Director",
        company: "Dhruv Agritechnologies Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Mr_Kiran_Antre.webp?v=2",
      },
      {
        name: "Mr. Vineet Jain",
        designation: "MD",
        company: "R M Phosphates & Chemicals Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Mr_Vineet_Jain.webp?v=2",
      },
    ],
  },
  {
    groupTitle: "CEO Panel: The Future of Agri-Communication",
    speakers: [
      {
        name: "Mr. Rajvir Rathi (Moderator)",
        designation: "Director, Agricultural Affairs & Policy, IBSL Lead, Traits Licensing Business",
        company: "Bayer CropScience",
        image: "/seasons/season-4/speakers/Mr_Rajvir_Rathi.webp?v=2",
      },
      {
        name: "Mr. Bharat Khemka",
        designation: "Chief Operating Officer",
        company: "Indofil Industries Limited",
        image: "/seasons/season-4/speakers/Mr_Bharat_Khemka.webp?v=2",
      },
      {
        name: "Mr. Ankur Aggarwal",
        designation: "Executive Chairman and Managing Director",
        company: "Crystal Crop Protection Ltd.",
        image: "/seasons/season-4/speakers/Mr_Ankur_Aggarwal.webp?v=2",
      },
      {
        name: "Mr. Naresh Deshmukh",
        designation: "President, Crop Nutrition",
        company: "Deepak Fertilisers and Petrochemicals Corp. Ltd.",
        image: "/seasons/season-4/speakers/Mr_Naresh_Deshmukh.webp?v=2",
      },
      {
        name: "Mr. Dinesh Singh",
        designation: "Business Head, Fertilizer",
        company: "Reliance Industries",
        image: "/seasons/season-4/speakers/Mr_Dinesh_Singh.webp?v=2",
      },
      {
        name: "Mr. Shanmugam Sambanthan",
        designation: "Head, Agriculture, MEIA (South Asia, Middle East & Africa)",
        company: "Novonesis",
        image: "/seasons/season-4/speakers/Mr_Shanmugam_Sambanthan.webp?v=2",
      },
      {
        name: "Mr. Toru Tamura",
        designation: "MD",
        company: "Bharat Certis AgriScience Ltd.",
        image: "/seasons/season-4/speakers/Mr_Toru_Tamura.webp?v=2",
      },
      {
        name: "Mr. Manoj Varshney",
        designation: "Chief Executive Officer",
        company: "IFFCO-MC Crop Science",
        image: "/seasons/season-4/speakers/Mr_Manoj_Varshney.webp?v=2",
      },
    ],
  },
  {
    groupTitle: "Brand Presentations",
    speakers: [
      {
        name: "Dr. Suresh MR",
        designation: "Global Strategy Lead",
        company: "Trishul BioTech",
        image: "/seasons/season-4/speakers/Dr_Suresh_MR.webp?v=2",
      },
      {
        name: "Ms. Arti Khare",
        designation: "Founder & Director",
        company: "SnailsConnect",
        image: "/seasons/season-4/speakers/Ms_Arti_Khare.webp?v=2",
      },
      {
        name: "Mr. Sanjeev Srivastava",
        designation: "CTO",
        company: "SnailsConnect",
        image: "/seasons/season-4/speakers/Mr_Sanjeev_Srivastava.webp?v=2",
      },
      {
        name: "Mr. Sumit Gupta",
        designation: "Director, Project",
        company: "Thakar Chemicals Limited",
        image: "/seasons/season-4/speakers/Mr_Sumit_Gupta.webp?v=2",
      },
      {
        name: "Mr. Arpit Jain",
        designation: "Director",
        company: "Fenton Chemicals Pvt. Ltd.",
        image: "/seasons/season-4/speakers/Mr_Arpit_Jain.webp?v=2",
      },
    ],
  },
  {
    groupTitle: "Valedictory Session & Awards Ceremony",
    speakers: [
      {
        name: "Dr. PK Singh (Guest of Honour)",
        designation: "Agriculture Commissioner",
        company: "DA&FW, Government of India",
        image: "/seasons/season-4/speakers/Dr_PK_Singh.webp?v=2",
      },
    ],
  },
];

export const awardsData = {
  eyebrow: "Gala Awards Night",
  heading: "Honouring the people moving agriculture forward",
  intro:
    "After a live theatre performance, \"Sharma Ji ki Surprise Party\" by Sansaptak, the evening honoured 26 companies and individuals across two categories, jury-choice and nomination-based. Dr. PK Singh, Agriculture Commissioner, DA&FW, Government of India, was the Guest of Honour. Indofil Industries was the Award Sponsor, and the Awards Jury was chaired by Prof. RB Singh.",
  groupPhoto: "/seasons/season-4/awards/group-photo-all-awardees.webp",
  lifetimeAchievement: {
    eyebrow: "Highest Honour • Lifetime Achievement",
    winner: "Shri Abhiram Seth",
    subtitle: "Founder & MD, AquaAgri",
    desc: "Pioneer in sustainable aqua agriculture and community-led seaweed cultivation through AquaAgri Processing Pvt. Ltd., empowering coastal livelihoods and advancing agricultural biostimulants.",
    image: "/seasons/season-4/awards/lifetime-abhiram-seth.webp",
    logo: "/seasons/season-4/awards/logos/aquaagri.webp",
  },
  // 10 Jury-Choice Awards (+ Lifetime Achievement above = 11)
  juryChoiceAwards: [
    { category: "CORPORATE EXCELLENCE", title: "Company of the Year", winner: "T. Stanes & Company Limited", desc: "", image: "/seasons/season-4/awards/jury-company-of-the-year.webp", logo: "/seasons/season-4/awards/logos/t-stanes.webp" },
    { category: "PEOPLE", title: "Voice of the Year", winner: "Ms. Komal Shah Bhukhanwala, Executive Director, SML Limited", desc: "", image: "/seasons/season-4/awards/jury-voice-of-the-year.webp", logo: "/seasons/season-4/awards/logos/sml.webp" },
    { category: "LEADERSHIP", title: "Changemaker Award (AgChem)", winner: "Shri RK Gupta, Chairman & MD, Thakar Chemicals Limited", desc: "", image: "/seasons/season-4/awards/jury-changemaker-agchem.webp", logo: "/seasons/season-4/awards/logos/thakar-chemicals.webp" },
    { category: "INNOVATION", title: "Pioneer Award (Biological)", winner: "Shri Shanmugam Sambanthan, Head Agriculture, MEIA, Novonesis", desc: "", image: "/seasons/season-4/awards/jury-pioneer-biological.webp", logo: "/seasons/season-4/awards/logos/novonesis.webp" },
    { category: "LEADERSHIP", title: "Growth Catalyst Award (Fertilizer)", winner: "Shri Naresh Deshmukh, President Crop Nutrition, Deepak Fertilisers and Petrochemicals Corp. Ltd.", desc: "", image: "/seasons/season-4/awards/jury-growth-catalyst-fertilizer.webp", logo: "" },
    { category: "INNOVATION", title: "NextGen Award (Seed)", winner: "East & West Seed", desc: "", image: "/seasons/season-4/awards/jury-nextgen-seed.webp", logo: "" },
    { category: "LEADERSHIP", title: "Shakti Award (Women)", winner: "Smt. Sandeepa Kanitkar, Managing Director, Kan Biosys", desc: "", image: "/seasons/season-4/awards/jury-shakti-women.webp", logo: "/seasons/season-4/awards/logos/kan-biosys.webp" },
    { category: "LEADERSHIP", title: "Visionary Entrepreneur Award", winner: "Miyabi Agroscience", desc: "", image: "/seasons/season-4/awards/jury-visionary-entrepreneur.webp", logo: "/seasons/season-4/awards/logos/miyabi-agroscience.webp" },
    { category: "POLICY", title: "Policy Driver Award", winner: "Shri Vipin Saini, CEO, BASAI", desc: "", image: "/seasons/season-4/awards/jury-policy-driver.webp", logo: "/seasons/season-4/sponsors/basai.webp" },
    { category: "SUSTAINABILITY", title: "Sustainability Champion Award", winner: "Dr. KRK Reddy, Founder & Managing Director, Sri BioAesthetics Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/jury-sustainability-champion.webp", logo: "/seasons/season-4/awards/logos/sribio.webp" },
  ],
  // 15 Nomination-Based Award winners
  nominationAwards: [
    { category: "CORPORATE EXCELLENCE", title: "Industry Excellence Award (Crop Protection)", winner: "UB Detsurf Industries Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/nom-ub-detsurf.webp", logo: "" },
    { category: "CORPORATE EXCELLENCE", title: "Industry Excellence Award (Soil Health & Biological)", winner: "Bioprime Agrisolution Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/nom-bioprime.webp", logo: "" },
    { category: "CORPORATE EXCELLENCE", title: "Industry Excellence Award (Fertilizer and Plant Nutrition)", winner: "Dhruv Agritechnologies Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/nom-dhruv-agritech.webp", logo: "/seasons/season-4/awards/logos/dhruv-agritech.webp" },
    { category: "CORPORATE EXCELLENCE", title: "Industry Excellence Award (Fertilizer and Plant Nutrition)", winner: "Hari Organic Manure", desc: "", image: "/seasons/season-4/awards/nom-hari-organic.webp", logo: "/seasons/season-4/awards/logos/hari-organic.webp" },
    { category: "CORPORATE EXCELLENCE", title: "Industry Excellence Award (Fertilizer and Plant Nutrition)", winner: "SAR Agro Industries Private Limited", desc: "", image: "/seasons/season-4/awards/nom-sar-agro.webp", logo: "/seasons/season-4/awards/logos/sar-agro.webp" },
    { category: "INNOVATION", title: "Industry Excellence Award (Farm Machinery & Agri-tech)", winner: "Aftem Khetigaadi Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/nom-khetigaadi.webp", logo: "" },
    { category: "INNOVATION", title: "Industry Excellence Award (R&D)", winner: "EpiLogic India Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/nom-epilogic.webp", logo: "/seasons/season-4/awards/logos/epilogic.webp" },
    { category: "INNOVATION", title: "Industry Excellence Award (R&D)", winner: "Sonkul Agro Industries Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/nom-sonkul-agro.webp", logo: "/seasons/season-4/awards/logos/sonkul-agro.webp" },
    { category: "CORPORATE EXCELLENCE", title: "Emerging Company of the Year Award", winner: "Fenton Chemicals Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/nom-fenton-chemicals.webp", logo: "/seasons/season-4/awards/logos/fenton-chemicals.webp" },
    { category: "CAMPAIGN", title: "Best Digital Marketing Award", winner: "R. M. Phosphates & Chemicals Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/nom-rm-phosphates.webp", logo: "" },
    { category: "CAMPAIGN", title: "Best Outdoor Campaign Award", winner: "Heranba Industries Limited", desc: "", image: "/seasons/season-4/awards/nom-heranba.webp", logo: "/seasons/season-4/awards/logos/heranba.webp" },
    { category: "CAMPAIGN", title: "Rural Engagement Award", winner: "Zydex Industries", desc: "", image: "/seasons/season-4/awards/nom-zydex-rural.webp", logo: "/seasons/season-4/awards/logos/zydex.webp" },
    { category: "PEOPLE", title: "Best Communicator Award (Male)", winner: "Dr. Shailendra Singh, COO, Zydex Industries Pvt. Ltd.", desc: "", image: "/seasons/season-4/awards/nom-shailendra-singh.webp", logo: "/seasons/season-4/awards/logos/zydex.webp" },
    { category: "PEOPLE", title: "Best Communicator Award (Female)", winner: "Ms. Kalyani Narayanan, VP, T. Stanes & Company Limited", desc: "", image: "/seasons/season-4/awards/nom-kalyani-narayanan.webp", logo: "/seasons/season-4/awards/logos/t-stanes.webp" },
    { category: "LEADERSHIP", title: "Marketing Leader of the Year Award", winner: "Mr. Sushil Kumar Bahuguna, Commercial Leader, IMEA, Momentive", desc: "", image: "/seasons/season-4/awards/nom-sushil-bahuguna.webp", logo: "/seasons/season-4/awards/logos/momentive.webp" },
  ],
};

export const sponsorsMeta = {
  eyebrow: "Gratitude",
  heading: "Sponsors, partners and brands that trust us",
  subline: "The companies and associations who made the fourth edition possible.",
};

export const sponsorsData = {
  mainSponsors: [
    {
      category: "AWARD SPONSOR",
      name: "Indofil",
      logo: "/seasons/season-4/sponsors/indofil.webp",
      alt: "Indofil - Award Sponsor",
    },
    {
      category: "MEMENTO SPONSOR",
      name: "Bharat Certis AgriScience Ltd.",
      logo: "/seasons/season-4/sponsors/bca.webp",
      alt: "Bharat Certis AgriScience Ltd. - Memento Sponsor",
    },
    {
      category: "LUNCH SPONSOR",
      name: "IFFCO-MC Crop Science",
      logo: "/seasons/season-4/sponsors/lunch_iffco_mc.webp",
      alt: "IFFCO-MC Crop Science - Lunch Sponsor",
    },
    {
      category: "LANYARD SPONSOR",
      name: "Reliance New Energy (Bio Energy)",
      logo: "/seasons/season-4/sponsors/reliance.webp",
      alt: "Reliance New Energy (Bio Energy) - Lanyard Sponsor",
    },
    {
      category: "KIT SPONSOR",
      name: "CCFI",
      logo: "/seasons/season-4/sponsors/ccfi.webp",
      alt: "CCFI - Kit Sponsor",
    },
    {
      category: "HIGH TEA SPONSOR",
      name: "Trishul Biotech",
      logo: "/seasons/season-4/sponsors/high_tea_trishul.webp",
      alt: "Trishul Biotech - High Tea Sponsor",
    },
    {
      category: "AGENDA SPONSOR",
      name: "Swaroop Agro Sciences",
      logo: "/seasons/season-4/sponsors/agenda_swaroop.webp",
      alt: "Swaroop Agro Sciences - Agenda Sponsor",
    },
    {
      category: "BADGE SPONSOR",
      name: "Dhanesha",
      logo: "/seasons/season-4/sponsors/dhanesha.webp",
      alt: "Dhanesha - Badge Sponsor",
    },
    {
      category: "RESEARCH PARTNER",
      name: "Market Insight Consultants",
      logo: "/seasons/season-4/sponsors/market_insight.webp",
      alt: "Market Insight Consultants - Research Partner",
    },
  ],
  goldSponsors: [
    {
      name: "Bayer",
      logo: "/seasons/season-4/sponsors/bayer.webp",
      alt: "Bayer - Gold Sponsor",
    },
    {
      name: "Savannah Seeds",
      logo: "/seasons/season-4/sponsors/savannah.webp",
      alt: "Savannah Seeds - Gold Sponsor",
    },
    {
      name: "UPL OpenAg",
      logo: "/seasons/season-4/sponsors/upl.webp",
      alt: "UPL OpenAg - Gold Sponsor",
    },
  ],
  galaAndPanelSponsors: [
    {
      category: "GALA DINNER SPONSOR",
      name: "Crystal Crop Protection",
      logo: "/seasons/season-4/sponsors/crystal.webp",
      alt: "Crystal Crop Protection - Gala Dinner Sponsor",
    },
    {
      category: "PANEL SPONSOR",
      name: "Aditya Birla (Hindalco)",
      logo: "/seasons/season-4/sponsors/aditya_birla.webp",
      alt: "Aditya Birla (Hindalco) - Panel Sponsor",
    },
  ],
  mediaPartners: [
    { name: "Krishi Jagran", logo: "/seasons/season-4/sponsors/krishi_jagran.webp", alt: "Krishi Jagran - Media Partner" },
    { name: "Pestology", logo: "/seasons/season-4/sponsors/pestology.webp", alt: "Pestology - Media Partner" },
    { name: "Krishak Jagat", logo: "/seasons/season-4/sponsors/krishak_jagat.webp", alt: "Krishak Jagat - Media Partner" },
    { name: "Fasal Kranti", logo: "/seasons/season-4/sponsors/fasal_kranti.webp", alt: "Fasal Kranti - Media Partner" },
  ],
  associationPartnersTop: [
    { name: "BASAI", logo: "/seasons/season-4/sponsors/basai.webp", alt: "BASAI - Industry Association Partner" },
    { name: "ACFI", logo: "/seasons/season-4/sponsors/acfi.webp", alt: "ACFI - Industry Association Partner" },
    { name: "BIPA", logo: "/seasons/season-4/sponsors/bipa.webp", alt: "BIPA - Industry Association Partner" },
  ],
  associationPartnersBottom: [
    { name: "AIM", logo: "/seasons/season-4/sponsors/aim.webp", alt: "AIM - Industry Association Partner" },
    { name: "CropLife India", logo: "/seasons/season-4/sponsors/croplife.webp", alt: "CropLife India - Industry Association Partner" },
  ],
  strategicPartners: [
    { name: "Ray Consulting", logo: "/seasons/season-4/sponsors/ray_consulting.webp", alt: "Ray Consulting - Strategic Partner" },
    { name: "ANC (Agri Network Consultancy)", logo: "/seasons/season-4/sponsors/anc.webp", alt: "ANC - Strategic Partner" },
  ],
  globalPartners: [
    { name: "BioAgTech World Congress", logo: "/seasons/season-4/sponsors/bioagtech.webp", alt: "BioAgTech World Congress - Global Partner" },
  ],
  specialPartners: [
    { category: "AGRI EDTECH PARTNER", name: "SnailsConnect", logo: "/seasons/season-4/sponsors/snailsconnect.webp", alt: "SnailsConnect - Agri EdTech Partner" },
    { category: "PODCAST PARTNER", name: "The Snail Show", logo: "/seasons/season-4/sponsors/the_snail_show.webp", alt: "The Snail Show - Podcast Partner" },
  ],
};

export const glimpseMeta = {
  eyebrow: "Glimpses",
  heading: "From the floor",
  subline: "The CEO panel, the audience, and the rooms where these conversations happened.",
};

export const glimpseImages = [
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03881.webp", full: "/seasons/season-4/glimpse/DSC03881.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03900.webp", full: "/seasons/season-4/glimpse/DSC03900.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03901.webp", full: "/seasons/season-4/glimpse/DSC03901.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03904.webp", full: "/seasons/season-4/glimpse/DSC03904.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03907.webp", full: "/seasons/season-4/glimpse/DSC03907.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03918.webp", full: "/seasons/season-4/glimpse/DSC03918.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03927.webp", full: "/seasons/season-4/glimpse/DSC03927.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03935.webp", full: "/seasons/season-4/glimpse/DSC03935.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03938.webp", full: "/seasons/season-4/glimpse/DSC03938.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03939.webp", full: "/seasons/season-4/glimpse/DSC03939.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03940.webp", full: "/seasons/season-4/glimpse/DSC03940.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03943.webp", full: "/seasons/season-4/glimpse/DSC03943.webp", portrait: true },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03945.webp", full: "/seasons/season-4/glimpse/DSC03945.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03961.webp", full: "/seasons/season-4/glimpse/DSC03961.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC03995.webp", full: "/seasons/season-4/glimpse/DSC03995.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04002.webp", full: "/seasons/season-4/glimpse/DSC04002.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04004.webp", full: "/seasons/season-4/glimpse/DSC04004.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04007.webp", full: "/seasons/season-4/glimpse/DSC04007.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04008.webp", full: "/seasons/season-4/glimpse/DSC04008.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04009.webp", full: "/seasons/season-4/glimpse/DSC04009.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04012.webp", full: "/seasons/season-4/glimpse/DSC04012.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04019.webp", full: "/seasons/season-4/glimpse/DSC04019.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04035.webp", full: "/seasons/season-4/glimpse/DSC04035.webp", portrait: true },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04042.webp", full: "/seasons/season-4/glimpse/DSC04042.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04058.webp", full: "/seasons/season-4/glimpse/DSC04058.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04064.webp", full: "/seasons/season-4/glimpse/DSC04064.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04066.webp", full: "/seasons/season-4/glimpse/DSC04066.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04080.webp", full: "/seasons/season-4/glimpse/DSC04080.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04081.webp", full: "/seasons/season-4/glimpse/DSC04081.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04096.webp", full: "/seasons/season-4/glimpse/DSC04096.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04101.webp", full: "/seasons/season-4/glimpse/DSC04101.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04106.webp", full: "/seasons/season-4/glimpse/DSC04106.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04111.webp", full: "/seasons/season-4/glimpse/DSC04111.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04118.webp", full: "/seasons/season-4/glimpse/DSC04118.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04292.webp", full: "/seasons/season-4/glimpse/DSC04292.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04298.webp", full: "/seasons/season-4/glimpse/DSC04298.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04299.webp", full: "/seasons/season-4/glimpse/DSC04299.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04317.webp", full: "/seasons/season-4/glimpse/DSC04317.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04322.webp", full: "/seasons/season-4/glimpse/DSC04322.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04332.webp", full: "/seasons/season-4/glimpse/DSC04332.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04333.webp", full: "/seasons/season-4/glimpse/DSC04333.webp", portrait: true },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04341.webp", full: "/seasons/season-4/glimpse/DSC04341.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04383.webp", full: "/seasons/season-4/glimpse/DSC04383.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04392.webp", full: "/seasons/season-4/glimpse/DSC04392.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04393.webp", full: "/seasons/season-4/glimpse/DSC04393.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04394.webp", full: "/seasons/season-4/glimpse/DSC04394.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04395.webp", full: "/seasons/season-4/glimpse/DSC04395.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04397.webp", full: "/seasons/season-4/glimpse/DSC04397.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04398.webp", full: "/seasons/season-4/glimpse/DSC04398.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04399.webp", full: "/seasons/season-4/glimpse/DSC04399.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04402.webp", full: "/seasons/season-4/glimpse/DSC04402.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04418.webp", full: "/seasons/season-4/glimpse/DSC04418.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04419.webp", full: "/seasons/season-4/glimpse/DSC04419.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04420.webp", full: "/seasons/season-4/glimpse/DSC04420.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04441.webp", full: "/seasons/season-4/glimpse/DSC04441.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04442.webp", full: "/seasons/season-4/glimpse/DSC04442.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04443.webp", full: "/seasons/season-4/glimpse/DSC04443.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04462.webp", full: "/seasons/season-4/glimpse/DSC04462.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04468.webp", full: "/seasons/season-4/glimpse/DSC04468.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04556.webp", full: "/seasons/season-4/glimpse/DSC04556.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04562.webp", full: "/seasons/season-4/glimpse/DSC04562.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04574.webp", full: "/seasons/season-4/glimpse/DSC04574.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04577.webp", full: "/seasons/season-4/glimpse/DSC04577.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04578.webp", full: "/seasons/season-4/glimpse/DSC04578.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04580.webp", full: "/seasons/season-4/glimpse/DSC04580.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04581.webp", full: "/seasons/season-4/glimpse/DSC04581.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04582.webp", full: "/seasons/season-4/glimpse/DSC04582.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04583.webp", full: "/seasons/season-4/glimpse/DSC04583.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04584.webp", full: "/seasons/season-4/glimpse/DSC04584.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04585.webp", full: "/seasons/season-4/glimpse/DSC04585.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04586.webp", full: "/seasons/season-4/glimpse/DSC04586.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04587.webp", full: "/seasons/season-4/glimpse/DSC04587.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04595.webp", full: "/seasons/season-4/glimpse/DSC04595.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04598.webp", full: "/seasons/season-4/glimpse/DSC04598.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04600.webp", full: "/seasons/season-4/glimpse/DSC04600.webp" },
  { thumb: "/seasons/season-4/glimpse/thumbs/DSC04603.webp", full: "/seasons/season-4/glimpse/DSC04603.webp" },
];
