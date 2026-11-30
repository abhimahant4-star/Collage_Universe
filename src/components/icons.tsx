import { CalendarCheck, CalendarClock, Globe, GraduationCap as DegreeIcon, Landmark, Laptop as OnlineIcon } from "lucide-react";
import type { BenefitIcon } from "@/data/content";
import {
  BedDouble, BookOpen, Briefcase, Building2, Bus, Calculator, Compass, Cpu, Dumbbell, FlaskConical,
  Headphones, HeartPulse, Laptop, Library, Presentation, Monitor, Palette, Search, Send, Stethoscope,
  Utensils, Wifi, BriefcaseBusiness, Microscope, type LucideIcon,
} from "lucide-react";
import type { CategoryId } from "@/data/categories";
import type { FacilityKey } from "@/data/colleges";

export const categoryIcons: Record<CategoryId, LucideIcon> = {
  engineering: Cpu,
  management: Briefcase,
  medical: Stethoscope,
  arts: Palette,
  commerce: Calculator,
  "computer-applications": Laptop,
  science: FlaskConical,
  education: BookOpen,
};

export const facilityInfo: Record<FacilityKey, { label: string; Icon: LucideIcon }> = {
  library: { label: "Library", Icon: Library },
  labs: { label: "Laboratories", Icon: Microscope },
  hostel: { label: "Hostel", Icon: BedDouble },
  wifi: { label: "Wi-Fi Campus", Icon: Wifi },
  sports: { label: "Sports", Icon: Dumbbell },
  transport: { label: "Transport", Icon: Bus },
  cafeteria: { label: "Cafeteria", Icon: Utensils },
  auditorium: { label: "Auditorium", Icon: Presentation },
  medical: { label: "Medical Room", Icon: HeartPulse },
  career: { label: "Career Guidance Cell", Icon: BriefcaseBusiness },
  "smart-classrooms": { label: "Smart Classrooms", Icon: Monitor },
  clinical: { label: "Clinical Training", Icon: Stethoscope },
};

export const featureIcons = { building: Building2, compass: Compass, send: Send, headphones: Headphones, search: Search } as const;


export const benefitIcons: Record<BenefitIcon, LucideIcon> = {
  degree: DegreeIcon,
  govt: Landmark,
  wes: Globe,
  slots: CalendarClock,
  weekend: CalendarCheck,
  online: OnlineIcon,
  job: BriefcaseBusiness,
  support: Headphones,
};
