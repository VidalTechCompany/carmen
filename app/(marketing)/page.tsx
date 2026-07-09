import { HomeSections } from "@/components/sections/home-sections";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Carmen Fruits Ltd | Premium Fruit Supply in Kenya",
  description:
    "Trusted fruit supplier in Embu, Kenya for wholesale, retail, institutions, farmer partnerships, and compost manure.",
  path: "/",
});

export default function HomePage() {
  return <HomeSections />;
}
