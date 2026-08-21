import { Hero } from "@/components/Hero";
import { HomeHighlights } from "@/components/HomeHighlights";
import { HomeFeaturedWork } from "@/components/HomeFeaturedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeHighlights />
      <HomeFeaturedWork />
    </>
  );
}
