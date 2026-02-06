import { Metadata } from "next";
import { UeberUnsContent } from "./content";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Lernen Sie Bayerwald IT-Solutions kennen – zwei IT-Profis aus Niederbayern mit Fokus auf nachhaltige Lösungen und persönliche Betreuung.",
};

export default function UeberUnsPage() {
  return <UeberUnsContent />;
}
