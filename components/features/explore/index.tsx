"use client";
import { useState } from "react";
import { Branding } from "./branding";
import { ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Software } from "./software";
import { Cybersecurity } from "./cybersecurity";
import { Growth } from "./growth";

export default function ExploreSection() {
  const [selected, setSelected] = useState("branding");
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="w-[90%] mx-auto">
      <div className="flex justify-center flex-col lg:flex-row items-center gap-8">
        <h1 className="text-2xl lg:text-5xl font-extrabold gap-4 uppercase text-blue-500">
          Explore How a typical project looks like with webBase
        </h1>
        <div className="bg-background p-2">
          <span className="font-bold">Solutions Pack</span> - We call our
          Software / IT solutions and Services “Pack” because we add new
          services every 3-6 months, so your business can stay “transformed”
          forever.
        </div>
      </div>
      <div className="flex flex-col justify-center items-center lg:flex-row lg:items-start gap-8 mt-10">
        <div
          className=" w-full lg:max-w-[400px] px-2 py-4"
          style={{
            backgroundImage: "url('/service-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundColor: "#0f143a",
            backgroundBlendMode: "overlay",
          }}
        >
          <Collapsible
            open={isOpen}
            onOpenChange={setIsOpen}
            className="flex w-full flex-col gap-2 hover:cursor-pointer"
          >
            <CollapsibleTrigger
              asChild
              className="px-6 py-4 flex justify-between rounded-md card"
            >
              <div className="text-3xl capitalize font-semibold">
                {selected}
                <Button variant="ghost" size="icon" className="size-8">
                  <ChevronsUpDown />
                  <span className="sr-only">Toggle</span>
                </Button>
              </div>
            </CollapsibleTrigger>

            <CollapsibleContent className="flex flex-col gap-2">
              <div
                className="rounded-md border px-4 py-2 font-mono text-3xl capitalize card"
                onClick={() => setSelected("branding")}
              >
                Branding
              </div>
              <div
                className="rounded-md border px-4 py-2 font-mono text-3xl capitalize card"
                onClick={() => setSelected("software")}
              >
                Software
              </div>
              <div
                className="rounded-md border px-4 py-2 font-mono text-3xl capitalize card"
                onClick={() => setSelected("cybersecurity")}
              >
                Cybersecurity
              </div>
              <div
                className="rounded-md border px-4 py-2 font-mono text-3xl capitalize card"
                onClick={() => setSelected("growth")}
              >
                Growth
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
        {selected === "branding" ? (
          <Branding />
        ) : selected === "software" ? (
          <Software />
        ) : selected === "cybersecurity" ? (
          <Cybersecurity />
        ) : (
          <Growth />
        )}
      </div>
    </div>
  );
}
