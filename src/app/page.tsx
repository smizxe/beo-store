import { Hero } from "@/components/home/Hero";
import { TrendingDrops } from "@/components/home/TrendingDrops";
import { Features } from "@/components/home/Features";
import { SocialProof } from "@/components/home/SocialProof";

export default function Home() {
  return (
    <>
      <Hero />
      <TrendingDrops />
      <Features />
      <SocialProof />
    </>
  );
}
