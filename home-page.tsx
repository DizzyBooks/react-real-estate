import { PublicPagesLayout } from "@/components/layout";
import HeroSection from "@/components/pages/home/hero-section";
import React from "react";

const HomePage = () => {
  return (
    <PublicPagesLayout>
      <HeroSection className="w-full min-h-screen h-screen  " />
      <div>------------------------------------------------------------------------------------------------</div>
      <div>This is the home page</div>
    </PublicPagesLayout>
  );
};

export default HomePage;
