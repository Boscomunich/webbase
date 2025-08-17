import {
  BookOpen,
  ChartColumnDecreasing,
  Crosshair,
  DollarSign,
  Flower,
  GlobeLock,
} from "lucide-react";
import Image from "next/image";

const items1 = [
  {
    name: "Analytics & business intelligence",
    icon: Crosshair,
  },
  {
    name: "Payments & sales (fin-tech)",
    icon: ChartColumnDecreasing,
  },
  {
    name: "Cybersecurity",
    icon: GlobeLock,
  },
];

const items2 = [
  {
    name: "Financial services & fintech",
    icon: DollarSign,
  },
  {
    name: "Healthcare (health-tech)",
    icon: Flower,
  },
  {
    name: "EDUCATION (ed-tech & e-learning)",
    icon: BookOpen,
  },
];

export default function BuildWithUs() {
  return (
    <div className="w-[90%] mx-auto p-16 flex flex-col lg:flex-row items-center gap-16 lg:gap-12 flex-5/6">
      <div className="text-3xl font-medium md:text-4xl lg:text-5xl w-full flex flex-col gap-4">
        <h1>
          Building{" "}
          <span className="bg-gradient-to-b from-blue-500 to-orange-500 bg-clip-text text-transparent">
            together
          </span>
        </h1>
        <p className="text-sm">
          We've listed a few industries we planned to build software on; If you
          need clarification on whether your business fits the bill, we'd love
          to talk anyway.
        </p>
        <Image
          src="/spiral.svg"
          alt="spiral-image"
          width={1000}
          height={1000}
        />
      </div>
      <div className=" w-full flex flex-col lg:flex-row gap-8">
        <div>
          <h1 className="w-[80%] p-3 border-l border-pink-400">
            Horizontal software solutions across industries
          </h1>
          <div className="flex flex-col mt-4">
            {items1.map((item, index) => (
              <div
                key={index}
                className="bg-[#0D131B] opacity-80 px-4 flex flex-col items-start justify-center gap-4 h-48 text-xl border-b-2 border-blue-500"
              >
                <div className="bg-[#15151D] size-16 rounded-full flex items-center justify-center">
                  <item.icon />
                </div>
                {item.name}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h1 className="w-[80%] p-3 border-l border-pink-400">
            Horizontal software solutions across industries
          </h1>
          <div className="flex flex-col mt-4">
            {items2.map((item, index) => (
              <div
                key={index}
                className="bg-[#0D131B] opacity-80 px-4 flex flex-col items-start justify-center gap-4 h-48 text-xl border-b-2 border-pink-500"
              >
                <div className="bg-[#15151D] size-16 rounded-full flex items-center justify-center">
                  <item.icon />
                </div>
                {item.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
