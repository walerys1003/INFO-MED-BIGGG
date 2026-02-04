import { 
  Zap, Play, FileText, Activity, User, Calendar, ArrowRight,
  Stethoscope, Heart, Syringe, Brain, Wind, Bone, Utensils, 
  ScanFace, Smile, ThermometerSun, Bug, Droplet, Filter, 
  Activity as Anesthesia, Leaf, Baby, Microscope, Eye, Settings, Ear
} from "lucide-react";

export interface Specialization {
  id: string;
  name: string;
  colorVar: string;
  lightColorVar: string;
  slug: string;
  icon?: any;
  articleCount?: number;
}

export const specializations: Specialization[] = [
  { id: "onkologia", name: "ONKOLOGIA", colorVar: "--color-spec-onkologia", lightColorVar: "--color-spec-onkologia-light", slug: "onkologia", icon: Zap, articleCount: 127 },
  { id: "kardiologia", name: "KARDIOLOGIA", colorVar: "--color-spec-kardiologia", lightColorVar: "--color-spec-kardiologia-light", slug: "kardiologia", icon: Heart, articleCount: 98 },
  { id: "diabetologia", name: "DIABETOLOGIA", colorVar: "--color-spec-diabetologia", lightColorVar: "--color-spec-diabetologia-light", slug: "diabetologia", icon: Syringe, articleCount: 85 },
  { id: "neurologia", name: "NEUROLOGIA", colorVar: "--color-spec-neurologia", lightColorVar: "--color-spec-neurologia-light", slug: "neurologia", icon: Brain, articleCount: 112 },
  { id: "pulmonologia", name: "PULMONOLOGIA", colorVar: "--color-spec-pulmonologia", lightColorVar: "--color-spec-pulmonologia-light", slug: "pulmonologia", icon: Wind, articleCount: 64 },
  { id: "reumatologia", name: "REUMATOLOGIA", colorVar: "--color-spec-reumatologia", lightColorVar: "--color-spec-reumatologia-light", slug: "reumatologia", icon: Bone, articleCount: 45 },
  { id: "gastroenterologia", name: "GASTROENTEROLOGIA", colorVar: "--color-spec-gastroenterologia", lightColorVar: "--color-spec-gastroenterologia-light", slug: "gastroenterologia", icon: Utensils, articleCount: 78 },
  { id: "dermatologia", name: "DERMATOLOGIA", colorVar: "--color-spec-dermatologia", lightColorVar: "--color-spec-dermatologia-light", slug: "dermatologia", icon: ScanFace, articleCount: 92 },
  { id: "psychiatria", name: "PSYCHIATRIA", colorVar: "--color-spec-psychiatria", lightColorVar: "--color-spec-psychiatria-light", slug: "psychiatria", icon: Smile, articleCount: 105 },
  { id: "endokrynologia", name: "ENDOKRYNOLOGIA", colorVar: "--color-spec-endokrynologia", lightColorVar: "--color-spec-endokrynologia-light", slug: "endokrynologia", icon: ThermometerSun, articleCount: 56 },
  { id: "infekcjologia", name: "INFEKCJOLOGIA", colorVar: "--color-spec-infekcjologia", lightColorVar: "--color-spec-infekcjologia-light", slug: "infekcjologia", icon: Bug, articleCount: 134 },
  { id: "hematologia", name: "HEMATOLOGIA", colorVar: "--color-spec-hematologia", lightColorVar: "--color-spec-hematologia-light", slug: "hematologia", icon: Droplet, articleCount: 42 },
  { id: "nefrologia", name: "NEFROLOGIA", colorVar: "--color-spec-nefrologia", lightColorVar: "--color-spec-nefrologia-light", slug: "nefrologia", icon: Filter, articleCount: 38 },
  { id: "anestezjologia", name: "ANESTEZJOLOGIA", colorVar: "--color-spec-anestezjologia", lightColorVar: "--color-spec-anestezjologia-light", slug: "anestezjologia", icon: Anesthesia, articleCount: 29 },
  { id: "alergologia", name: "ALERGOLOGIA", colorVar: "--color-spec-alergologia", lightColorVar: "--color-spec-alergologia-light", slug: "alergologia", icon: Leaf, articleCount: 67 },
  { id: "urologia", name: "UROLOGIA", colorVar: "--color-spec-urologia", lightColorVar: "--color-spec-urologia-light", slug: "urologia", icon: Settings, articleCount: 51 },
  { id: "oftalmologia", name: "OFTALMOLOGIA", colorVar: "--color-spec-oftalmologia", lightColorVar: "--color-spec-oftalmologia-light", slug: "oftalmologia", icon: Eye, articleCount: 44 },
  { id: "ginekologia", name: "GINEKOLOGIA", colorVar: "--color-spec-ginekologia", lightColorVar: "--color-spec-ginekologia-light", slug: "ginekologia", icon: Baby, articleCount: 118 },
  { id: "ortopedia", name: "ORTOPEDIA", colorVar: "--color-spec-ortopedia", lightColorVar: "--color-spec-ortopedia-light", slug: "ortopedia", icon: Bone, articleCount: 89 },
  { id: "laryngologia", name: "LARYNGOLOGIA", colorVar: "--color-spec-laryngologia", lightColorVar: "--color-spec-laryngologia-light", slug: "laryngologia", icon: Ear, articleCount: 35 },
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
    title: "Nowe wytyczne w leczeniu cukrzycy typu 2 u młodzieży",
    excerpt: "Zaktualizowane standardy Polskiego Towarzystwa Diabetologicznego kładą nacisk na wczesną interwencję farmakologiczną.",
    category: specializations[2], // Diabetologia
    date: "10 min temu",
    type: "article"
  },
  {
    id: "7",
    title: "Przełom w terapii RZS: Nowy lek biologiczny refundowany",
    excerpt: "Ministerstwo Zdrowia ogłosiło nową listę refundacyjną obejmującą innowacyjne terapie reumatologiczne.",
    category: specializations[5], // Reumatologia
    date: "1 godz. temu",
    type: "article"
  },
   {
    id: "8",
    title: "Epidemia grypy w odwrocie - raport PZH",
    excerpt: "Liczba zachorowań spada trzeci tydzień z rzędu, jednak eksperci ostrzegają przed drugą falą.",
    category: specializations[10], // Infekcjologia
    date: "3 godz. temu",
    type: "article"
  }
];
