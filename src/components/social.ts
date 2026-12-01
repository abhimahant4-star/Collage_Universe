import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { site } from "@/data/site";

/** Social media profiles (URLs set in src/data/site.ts). */
export const socialLinks = [
  { href: site.social.facebook, label: "Facebook", Icon: Facebook },
  { href: site.social.instagram, label: "Instagram", Icon: Instagram },
  { href: site.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: site.social.youtube, label: "YouTube", Icon: Youtube },
  { href: site.social.x, label: "X (Twitter)", Icon: Twitter },
];
