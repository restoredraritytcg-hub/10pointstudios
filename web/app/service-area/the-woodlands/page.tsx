import type { Metadata } from "next";
import { ServiceAreaPage } from "@/components/ServiceAreaPage";
import { pageMeta } from "@/lib/meta";
import { serviceAreas } from "@/lib/service-areas";

const area = serviceAreas["the-woodlands"];

export const metadata: Metadata = {
  ...pageMeta({
    title: area.title,
    description: area.description,
    path: area.path,
  }),
  robots: { index: false, follow: false },
};

export default function TheWoodlandsPage() {
  return <ServiceAreaPage slug="the-woodlands" />;
}
