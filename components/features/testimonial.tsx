import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Desmond Crooker",
    platform: "Amcec health",
    review:
      "Working with WebBase was a game-changer for our business. Their team took the time to understand our goals and delivered a stunning, high-performance website that not only looks great but functions flawlessly. From design to deployment, their attention to detail and commitment to quality were unmatched. We’ve seen a noticeable boost in user engagement and client inquiries since the launch. Highly recommend WebBase to any business looking for a reliable and innovative web development partner.",
  },
  {
    name: "Desmond Crooker",
    platform: "Amcec health",
    review:
      "Working with WebBase was a game-changer for our business. Their team took the time to understand our goals and delivered a stunning, high-performance website that not only looks great but functions flawlessly. From design to deployment, their attention to detail and commitment to quality were unmatched. We’ve seen a noticeable boost in user engagement and client inquiries since the launch. Highly recommend WebBase to any business looking for a reliable and innovative web development partner.",
  },
  {
    name: "Desmond Crooker",
    platform: "Amcec health",
    review:
      "Working with WebBase was a game-changer for our business. Their team took the time to understand our goals and delivered a stunning, high-performance website that not only looks great but functions flawlessly. From design to deployment, their attention to detail and commitment to quality were unmatched. We’ve seen a noticeable boost in user engagement and client inquiries since the launch. Highly recommend WebBase to any business looking for a reliable and innovative web development partner.",
  },
];

export default function Testimonial() {
  return (
    <div className="bg-card w-[90%] mx-auto relative py-10">
      <h1 className="text-3xl lg:text-5xl font-extrabold text-blue-500 text-center">
        Testimonials
      </h1>
      <p className="text-center max-w-md mx-auto mb-10">
        webBase is a platform that’s open to every Business. They share their
        experiences to help others make better choices and encourage companies
        to up their game
      </p>
      <div className="flex justify-center">
        <Carousel className="w-[90%] max-w-lg">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="gap-12">
                    <CardHeader className="flex flex-col justify-center items-center gap-4">
                      <CardTitle>{testimonial.name}</CardTitle>
                      <CardTitle>{testimonial.platform}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center text-center h-auto">
                      {testimonial.review}
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
  );
}
