import heroImg from "@/public/webbase-hero-image.png";
import graph from "@/public/graph.png";
import { Button } from "../ui/button";
import Image from "next/image";

export function HeroSection() {
  return (
    <div className="relative w-full min-h-screen mt-40">
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${heroImg.src})`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      ></div>

      <div className="relative z-10 h-full flex flex-col justify-center px-4 lg:px-16">
        <div className="flex flex-col lg:flex-row justify-between items-center">
          <div className="text-3xl lg:text-5xl font-extrabold gap-4 uppercase text-white w-full lg:w-[40%] text-left mb-8 lg:mb-0">
            Explore Endless Global Possibilities as a{" "}
            <span className="text-blue-500">Business</span>
            <div className="text-lg lg:text-xl font-medium text-left text-gray-300 mt-4">
              Join us in revolutionizing the way businesses connect and thrive
              globally.
            </div>
            <Button className="bg-blue-500 text-white rounded-xl mt-6">
              Start Building
            </Button>
          </div>

          {/* This seems duplicate - consider removing or modifying */}
          <div className="text-lg lg:text-xl text-center text-gray-300 lg:w-[40%]">
            <Image src={graph} alt="graph image" />
          </div>
        </div>

        <div className="mt-16 lg:mt-32">
          <h1 className="text-3xl lg:text-5xl font-extrabold text-blue-500 text-left">
            Build an entirely new World
          </h1>
          <div className="text-lg lg:text-xl text-gray-300 mt-4">
            Picture it as a roadmap, tailored at any stage and growth of your
            business
          </div>
        </div>
      </div>
    </div>
  );
}
