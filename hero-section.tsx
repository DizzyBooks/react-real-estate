import { modernprefabhome } from "@/assets";
import { Button } from "@/components/ui/button";
import React from "react";
import HeroSectionPropertyForm from "./hero-section-property-form";

type HeroSectionProps = {
  className?: string;
};

const HeroSection = ({ className }: HeroSectionProps) => {
  return (
    <section className={`${className} text-white`}>
      <div
        className=" h-full w-full"
        style={{
          backgroundImage: `url(${modernprefabhome})`,
          backgroundSize: "cover", // Adjust as needed
          backgroundPosition: "center", // Adjust as needed
          backgroundRepeat:"no-repeat"
          // minHeight: "100vh",  Ensure it covers the full viewport height
        }}
      >
        <div className=" h-full w-full place-content-center bg-black/70 px-17 ">
          <div className=" ">
            <h1 className=" font-semibold text-4xl ">Find Your Dream Home Today</h1>
            <p className="text-white/70 ">
              Discover properties that match your lifestyle, budget, and future
              goals.<br/> Whether you're buying, selling, or just browsing, we make
              real estate simple, personal, and rewarding.
            </p>
          </div>
          <div>
            {/* <Button className="bg-black">Get Started</Button> */}
            <HeroSectionPropertyForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
