import React from "react";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

const HeroSection = () => {
  return (
    <div className="flex flex-row">
      <div className="text-center p-8 flex flex-col items-center justify-center w-[50%]">
        <HeroLeft />
      </div>
      <div className="w-[50%] flex items-center justify-center">
        {/* <video
          src="/ArogyAI_Hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full mt-[6%] h-[93.5%] object-cover object-[20%_center] border rounded-lg shadow-lg"
        ></video> */}
        <HeroRight />
      </div>
    </div>
  );
};

export default HeroSection;
