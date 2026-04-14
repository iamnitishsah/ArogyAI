import React from "react";
import Autoplay from "embla-carousel-autoplay";

import { Card, CardContent } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { images } from "@/lib/constants";

const HeroRight = () => {
  return (
    <Carousel
      className="w-full"
      opts={{
        loop: true,
      }}
      plugins={[
        Autoplay({
          delay: 2000, 
          stopOnInteraction: false,
        }),
      ]}
    >
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index} className="flex justify-center items-center">
            <div className="p-1 w-full h-full">
              <Card className="w-fit h-100 bg-transparent flex justify-center items-center">
                <CardContent className="flex justify-center items-center w-full h-full">
                  <img
                    src={image}
                    alt={`Carousel ${index + 1}`}
                    className="max-h-full object-contain"
                  />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
};

export default HeroRight;