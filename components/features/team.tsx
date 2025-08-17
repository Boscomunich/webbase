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

const team = [
  {
    title: "Product Designer",
    name: "Kenneth Uwakwe",
    description:
      "Designing intuitive, user-first experiences for 6+ years, I turn complex challenges into impactful digital solutions.",
    link: "https://www.linkedin.com/in/kenneth-uwakwe-5ab3b27a/",
    image: "/team/product-designer2.jpeg",
  },
  {
    title: "Product Designer",
    name: "Obechi-Onyem Agbor",
    description:
      "Blending function and beauty, I craft inclusive designs that are both essential and effortlessly usable.",
    link: "https://www.linkedin.com/in/obechi-onyem-agbor-147118229/",
    image: "/team/product-designer.jpeg",
  },
  {
    title: "Full Stack Developer",
    name: "Chidera (Solomon) Obuegbe",
    description:
      "Full-stack engineer with a backend edge—building scalable, reliable systems that power innovation.",
    link: "https://www.linkedin.com/in/chidera-obuegbe-ab46b225b/",
    image: "/team/developer.jpeg",
  },
  {
    title: "Blockchain Developer",
    name: "Roqib Yusuf",
    description:
      "MERN & blockchain developer creating next-gen web and dApps with clean code and Web3 vision.",
    link: "https://www.linkedin.com/in/roqib-yusuf/",
    image: "/team/blockchain-dev.jpeg",
  },
  {
    title: "AI Engineer",
    name: "Moses Daudu",
    description:
      "Senior AI engineer turning big ideas into scalable LLM and generative AI solutions.",
    link: "https://www.linkedin.com/in/moses-daudu-571674111/",
    image: "/team/ai-engineer.jpeg",
  },
  {
    title: "Product Manager",
    name: "Jedida Okonkwo",
    description:
      "Forward-thinking product leader bridging strategy and execution to deliver impactful solutions in tech, e-commerce, and Web3.",
    link: "https://www.linkedin.com/in/jedidaa/",
    image: "/team/project-manager.jpeg",
  },
];

export default function Team() {
  return (
    <div className="bg-card w-[90%] mx-auto my-16 py-16 relative pb-10">
      <h1 className="text-3xl lg:text-5xl font-extrabold text-blue-500 text-center">
        Meet our team of experts
      </h1>
      <p className="text-center max-w-md mx-auto mb-10">
        We are team of developers, designers and IT specialists who come
        together for the common goal - which is to transform businesses.
      </p>
      <div className="flex justify-center">
        <Carousel className="w-[90%]">
          <CarouselContent>
            {team.map((member, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="p-0 pb-10">
                    <Image
                      src={member.image}
                      alt={member.title}
                      width={1000}
                      height={100}
                    />

                    {/* Name & Title */}
                    <div className="mx-4 mt-4">
                      <h3 className="text-lg font-bold text-foreground">
                        {member.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {member.title}
                      </p>
                    </div>
                    <CardDescription className="mx-4 mt-2">
                      {member.description}
                    </CardDescription>
                    <a
                      href={member.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mx-4 mt-3 text-ring text-sm flex justify-start gap-2 items-center hover:underline"
                    >
                      View LInkdln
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
      </div>
    </div>
  );
}
