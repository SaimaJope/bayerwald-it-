import { Metadata } from "next";
import { KontaktContent } from "./content";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontaktieren Sie Bayerwald IT-Solutions – Ihr IT-Partner aus Niederbayern. Unverbindliche Beratung zu IT-Support, Systembetreuung und mehr.",
};

export default function KontaktPage() {
  return <KontaktContent />;
}
