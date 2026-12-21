import { Clapperboard, Earth, GraduationCap, MonitorPlay, Users } from "lucide-react";
import NumberTiles from "./NumberTiles";

/* CU Online's own figures, as published on onlinecu.in. For the CU Online page only. */
const numbers = [
  { Icon: Users, value: 25000, suffix: "+", text: "Students from 28 Indian states, 8 UTs and 54+ countries" },
  { Icon: MonitorPlay, value: 4000, suffix: "+", text: "Live session recordings, case studies, industry reports and scholarly articles" },
  { Icon: Clapperboard, value: 1000, suffix: "+", text: "Master classes, industry expert sessions and leadership talks" },
  { Icon: GraduationCap, value: 800, suffix: "+", text: "Alumni in leadership positions across the globe" },
  { Icon: Earth, value: 2500, suffix: "+", text: "International students from 54+ countries and 100+ ethnicities" },
];

export default function CuNumbers({ className }: { className?: string }) {
  return <NumberTiles className={className} title="CU Online in numbers" note="Figures as published by CU Online." items={numbers} />;
}
