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
    name: "Dr. Stephanie Woods",
    platform: "Hospyta",
    review:
      "WebBase exceeded our expectations in developing Hospyta. They built a seamless and intuitive healthcare platform that perfectly combines functionality with modern design. The user interface is clean, easy to navigate, and optimized for performance. Their team communicated clearly at every stage and delivered on time without compromising quality. We’ve already received incredible feedback from users and partners alike.",
  },
  {
    name: "Desmond Crooker",
    platform: "Amcec Health",
    review:
      "Working with WebBase was a game-changer for our business. Their team took the time to understand our goals and delivered a stunning, high-performance website that not only looks great but functions flawlessly. From design to deployment, their attention to detail and commitment to quality were unmatched. We’ve seen a noticeable boost in user engagement and client inquiries since the launch. Highly recommend WebBase to any business looking for a reliable and innovative web development partner.",
  },
  {
    name: "Pastor David Onuoha",
    platform: "Homeofvictory",
    review:
      "WebBase brought our vision for Homeofvictory to life in the most inspiring way. They designed a beautiful, responsive, and spiritually uplifting website that helps us reach people across the world. The team was patient, creative, and deeply committed to understanding our mission. Our online community has grown significantly since the site launched — truly a blessing to work with them.",
  },
  {
    name: "Dr. Felicia Grant",
    platform: "Nursiscope",
    review:
      "The WebBase team delivered a world-class website for Nursiscope. Their expertise in design, branding, and performance optimization was evident from start to finish. The site perfectly captures our mission of transforming healthcare through research and innovation. We appreciated their professionalism, creativity, and ability to turn complex ideas into a visually stunning and functional platform.",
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
