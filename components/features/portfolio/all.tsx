import * as React from "react";

import { Card, CardDescription } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Hospyta",
    description: "A health care platform offering online services",
    link: "https://hospyta.com/",
    image: "/projects/hospyta.png",
  },
  {
    title: "Hospyta",
    description: "A health care platform offering online services",
    link: "https://hospyta.com/",
    image: "/projects/hospyta.png",
  },
  {
    title: "Hospyta",
    description: "A health care platform offering online services",
    link: "https://hospyta.com/",
    image: "/projects/hospyta.png",
  },
  {
    title: "Hospyta",
    description: "A health care platform offering online services",
    link: "https://hospyta.com/",
    image: "/projects/hospyta.png",
  },
  {
    title: "Hospyta",
    description: "A health care platform offering online services",
    link: "https://hospyta.com/",
    image: "/projects/hospyta.png",
  },
];

export function AllProjects() {
  return (
    <Carousel className="w-full">
      <CarouselContent>
        {projects.map((project, index) => (
          <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card className="p-0 pb-10">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={1000}
                  height={1000}
                />

                <CardDescription className="mx-4">
                  {project.description}
                </CardDescription>
                <a
                  href={project.link}
                  target="_blank"
                  className="mx-4 text-ring text-sm flex justify-start gap-2"
                >
                  Explore project
                  <span>
                    <ArrowRight />
                  </span>
                </a>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
