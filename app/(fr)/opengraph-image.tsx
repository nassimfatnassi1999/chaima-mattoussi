import { ogImage } from "@/components/og";

export const alt = "Chaima Matoussi — Ingénieure Cloud, DevOps & Cybersécurité";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage("fr");
}
