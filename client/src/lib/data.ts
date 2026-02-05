import { Zap, Play, FileText, Activity, User, Calendar, ArrowRight } from "lucide-react";

export interface Specialization {
  id: string;
  name: string;
  colorVar: string;
  lightColorVar: string;
  slug: string;
}

export const specializations: Specialization[] = [
  // Premium - Level 1
  { id: "onkologia", name: "ONKOLOGIA", colorVar: "--color-spec-onkologia", lightColorVar: "--color-spec-onkologia-light", slug: "onkologia" }, // Link: /onkologia
  { id: "kardiologia", name: "KARDIOLOGIA", colorVar: "--color-spec-kardiologia", lightColorVar: "--color-spec-kardiologia-light", slug: "kardiologia" },
  { id: "neurologia", name: "NEUROLOGIA", colorVar: "--color-spec-neurologia", lightColorVar: "--color-spec-neurologia-light", slug: "neurologia" },
  { id: "diabetologia", name: "DIABETOLOGIA", colorVar: "--color-spec-diabetologia", lightColorVar: "--color-spec-diabetologia-light", slug: "diabetologia" },
  
  // Standard - Level 2
  { id: "pulmonologia", name: "PULMONOLOGIA", colorVar: "--color-spec-pulmonologia", lightColorVar: "--color-spec-pulmonologia-light", slug: "pulmonologia" },
  { id: "reumatologia", name: "REUMATOLOGIA", colorVar: "--color-spec-reumatologia", lightColorVar: "--color-spec-reumatologia-light", slug: "reumatologia" },
  { id: "gastroenterologia", name: "GASTROENTEROLOGIA", colorVar: "--color-spec-gastroenterologia", lightColorVar: "--color-spec-gastroenterologia-light", slug: "gastroenterologia" },
  { id: "dermatologia", name: "DERMATOLOGIA", colorVar: "--color-spec-dermatologia", lightColorVar: "--color-spec-dermatologia-light", slug: "dermatologia" },
  { id: "psychiatria", name: "PSYCHIATRIA", colorVar: "--color-spec-psychiatria", lightColorVar: "--color-spec-psychiatria-light", slug: "psychiatria" },
  { id: "endokrynologia", name: "ENDOKRYNOLOGIA", colorVar: "--color-spec-endokrynologia", lightColorVar: "--color-spec-endokrynologia-light", slug: "endokrynologia" },
  
  // Compact - Level 3
  { id: "infekcjologia", name: "INFEKCJOLOGIA", colorVar: "--color-spec-infekcjologia", lightColorVar: "--color-spec-infekcjologia-light", slug: "infekcjologia" },
  { id: "hematologia", name: "HEMATOLOGIA", colorVar: "--color-spec-hematologia", lightColorVar: "--color-spec-hematologia-light", slug: "hematologia" },
  { id: "nefrologia", name: "NEFROLOGIA", colorVar: "--color-spec-nefrologia", lightColorVar: "--color-spec-nefrologia-light", slug: "nefrologia" },
  { id: "anestezjologia", name: "ANESTEZJOLOGIA", colorVar: "--color-spec-anestezjologia", lightColorVar: "--color-spec-anestezjologia-light", slug: "anestezjologia" },
  { id: "alergologia", name: "ALERGOLOGIA", colorVar: "--color-spec-alergologia", lightColorVar: "--color-spec-alergologia-light", slug: "alergologia" },
  { id: "urologia", name: "UROLOGIA", colorVar: "--color-spec-urologia", lightColorVar: "--color-spec-urologia-light", slug: "urologia" },
  { id: "oftalmologia", name: "OFTALMOLOGIA", colorVar: "--color-spec-oftalmologia", lightColorVar: "--color-spec-oftalmologia-light", slug: "oftalmologia" },
  { id: "ginekologia", name: "GINEKOLOGIA", colorVar: "--color-spec-ginekologia", lightColorVar: "--color-spec-ginekologia-light", slug: "ginekologia" },
  { id: "ortopedia", name: "ORTOPEDIA", colorVar: "--color-spec-ortopedia", lightColorVar: "--color-spec-ortopedia-light", slug: "ortopedia" },
  { id: "laryngologia", name: "LARYNGOLOGIA", colorVar: "--color-spec-laryngologia", lightColorVar: "--color-spec-laryngologia-light", slug: "laryngologia" },
  { id: "onkologia-dziecieca", name: "ONKOLOGIA DZIECIĘCA", colorVar: "--color-spec-onkologia", lightColorVar: "--color-spec-onkologia-light", slug: "onkologia-dziecieca" },
  { id: "kardiologia-interwencyjna", name: "KARDIOLOGIA INTERWENCYJNA", colorVar: "--color-spec-kardiologia", lightColorVar: "--color-spec-kardiologia-light", slug: "kardiologia-interwencyjna" },
];

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: Specialization;
  image?: string;
  author?: {
    name: string;
    title: string;
    avatar: string;
  };
  date: string;
  type: "video" | "article" | "opinion";
  isBreaking?: boolean;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Konferencja w Łodzi: Biomechanika Przyszłości i Nowe Metody Ablacji",
    excerpt: "Lódzcy lekarze - prawdopodobnie jako pierwsi w kraju - pokazali publicznie przebieg operacji na otwartym sercu metodą ablacji. Przełom w kardiologii inwazyjnej.",
    category: specializations[1], // Kardiologia
    image: "/images/hero-conference.png",
    date: "Dzisiaj, 14:00",
    type: "video",
    isBreaking: true,
  },
  {
    id: "2",
    title: "Otwarcie poradni genetycznej NZOZ Genomed w Lublinie",
    excerpt: "Mając na uwadze, że nowy model działalności organizacyjnej ukazuje nam horyzonty kolejnych kroków w rozwoju diagnostyki genetycznej.",
    category: specializations[0], // Onkologia
    image: "/images/news-lab.png",
    date: "Wczoraj, 18:30",
    type: "article",
  },
  {
    id: "3",
    title: "Nowy sprzęt szpitala wojewódzkiego: Inwestycja 20mln PLN",
    excerpt: "Pomijając fakt, że aktualna struktura organizacji rozszerza nam horyzonty, szpital zyskał najnowocześniejszy rezonans magnetyczny w regionie.",
    category: specializations[13], // Anestezjologia (generic hospital news)
    image: "/images/news-hospital.png",
    date: "Dzisiaj, 09:15",
    type: "article",
  },
  {
    id: "4",
    title: "Zbudowano robota z DNA niszczącego komórki nowotworowe",
    excerpt: "Gdy za sobą proces wdrożenia i unowocześniania form oddziaływania. Podobnie, wzmocnienie i miejsce ostatnimi czasy.",
    category: specializations[0], // Onkologia
    image: "/images/news-dna.png",
    date: "2 godz. temu",
    type: "article",
  },
  {
    id: "5",
    title: "Etyka w medycynie przyszłości: Gdzie stawiamy granicę?",
    excerpt: "Analiza prawna i etyczna nowych procedur edycji genomu ludzkiego w kontekście standardów europejskich.",
    category: specializations[8], // Psychiatria (used for opinion/ethics here visually)
    image: "/images/doctor-1.png",
    author: {
      name: "prof. William Robles",
      title: "Filozof Medycyny",
      avatar: "/images/doctor-1.png"
    },
    date: "Opinia Eksperta",
    type: "opinion",
  },
  {
    id: "6",
    title: "Jak zmienia się podejście do leczenia cukrzycy typu 2 – porównanie SGLT-2 i GLP-1",
    excerpt: "Zaawansowane systemy AI analizują tysiące publikacji naukowych, aby dostarczać syntetyczne raporty dla lekarzy.",
    category: specializations[3], // Diabetologia
    date: "10 min temu",
    type: "article",
    image: "/images/news-diabetes.jpg"
  },
  {
    id: "7",
    title: "Wpływ terapii immunomodulacyjnych na leczenie RZS – najnowsze wyniki badań",
    excerpt: "Dynamiczne raporty na temat skuteczności leków i terapii – AI porównuje wyniki badań i generuje przejrzyste podsumowania.",
    category: specializations[5], // Reumatologia
    date: "1 godz. temu",
    type: "article",
    image: "/images/news-rheumatology.jpg"
  },
  {
    id: "8",
    title: "Które terapie biologiczne w onkologii wykazują najlepszą skuteczność w 2026 roku?",
    excerpt: "AI-Generated Medical Insights – codziennie aktualizowane raporty AI, analizujące najważniejsze zmiany w terapii i diagnostyce.",
    category: specializations[10], // Infekcjologia
    date: "3 godz. temu",
    type: "article",
    image: "/images/news-flu.jpg"
  },
  // --- USER PROVIDED CONTENT FOR COMPACT SECTIONS ---
  // INFEKCJOLOGIA
  {
    id: "inf-1",
    title: "Przełom w infekcjologii: Nowe terapie 2026",
    excerpt: "Lódzcy lekarze - prawdopodobnie jako pierwsi w kraju - pokazali publicznie przebieg operacji na otwartym sercu metodą ablacji. Przełom w kardiologii inwazyjnej.",
    category: specializations[10],
    date: "Raport",
    type: "article",
    image: "/images/bento-infectious.jpg"
  },
  // HEMATOLOGIA
  {
    id: "hem-1",
    title: "Przełom w hematologii: Nowe terapie 2026",
    excerpt: "Nowe metody leczenia białaczki limfoblastycznej wchodzą do fazy badań klinicznych III fazy.",
    category: specializations[11],
    date: "14:30",
    isBreaking: true,
    type: "article",
    image: "/images/bento-hematology.jpg"
  },
  // NEFROLOGIA
  {
    id: "nef-1",
    title: "Przełom w nefrologii: Nowe terapie 2026",
    excerpt: "Sztuczna nerka biohybrydowa - czy to koniec ery dializ? Analiza postępów w inżynierii tkankowej.",
    category: specializations[12],
    date: "Dzisiaj",
    type: "article",
    image: "/images/bento-nephrology.jpg"
  },
  // ANESTEZJOLOGIA
  {
    id: "ane-1",
    title: "Przełom w anestezjologii: Nowe terapie 2026",
    excerpt: "Bezpieczeństwo pacjenta w dobie AI - automatyzacja podawania leków znieczulających.",
    category: specializations[13],
    date: "Analiza Eksperta",
    author: { name: "Dr hab. Medyk", title: "Anestezjolog", avatar: "/images/doctor-1.png" },
    type: "opinion",
    image: "/images/bento-anesthesiology.jpg"
  },
  // ALERGOLOGIA
  {
    id: "ale-1",
    title: "Przełom w alergologii: Nowe terapie 2026",
    excerpt: "Odczulanie nowej generacji - szczepionki peptydowe zmieniają paradygmat leczenia.",
    category: specializations[14],
    date: "Wczoraj",
    type: "article",
    image: "/images/bento-allergology.jpg"
  },
  // UROLOGIA
  {
    id: "uro-1",
    title: "Przełom w urologii: Nowe terapie 2026",
    excerpt: "Lódzcy lekarze - prawdopodobnie jako pierwsi w kraju - pokazali publicznie przebieg operacji na otwartym sercu metodą ablacji.",
    category: specializations[15],
    date: "Raport",
    type: "article",
    image: "/images/bento-urology.jpg"
  },
  // OFTALMOLOGIA
  {
    id: "oft-1",
    title: "Przełom w oftalmologii: Nowe terapie 2026",
    excerpt: "Terapia genowa w leczeniu dziedzicznych chorób siatkówki - pierwsze sukcesy w Polsce.",
    category: specializations[16],
    date: "Analiza Eksperta",
    author: { name: "Dr hab. Medyk", title: "Okulista", avatar: "/images/doctor-2.png" },
    type: "opinion",
    image: "/images/bento-ophthalmology.jpg"
  },
  // GINEKOLOGIA
  {
    id: "gin-1",
    title: "Przełom w ginekologii: Nowe terapie 2026",
    excerpt: "Diagnostyka prenatalna z krwi matki - rozszerzony panel badań refundowany od lipca.",
    category: specializations[17],
    date: "14:30",
    isBreaking: true,
    type: "article",
    image: "/images/bento-gynecology.jpg"
  },
  // ORTOPEDIA
  {
    id: "ort-1",
    title: "Przełom w ortopedii: Nowe terapie 2026",
    excerpt: "Biodrukowanie łąkotek i więzadeł - szansa dla sportowców na szybszy powrót do zdrowia.",
    category: specializations[18],
    date: "14:30",
    isBreaking: true,
    type: "article",
    image: "/images/bento-orthopedics.jpg"
  },
  // LARYNGOLOGIA
  {
    id: "lar-1",
    title: "Przełom w laryngologii: Nowe terapie 2026",
    excerpt: "Implanty ślimakowe nowej generacji współpracujące bezpośrednio ze smartfonem.",
    category: specializations[19],
    date: "Raport",
    type: "article",
    image: "/images/bento-laryngology.jpg"
  }
];