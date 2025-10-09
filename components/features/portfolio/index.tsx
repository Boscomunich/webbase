import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AllProjects } from "./all";
import { BrandingProjects } from "./branding";
import { UIUXProjects } from "./uiux";
import { DevelopmentProjects } from "./development";
import { CybersecurityProjects } from "./cyber-security";

export default function Portfolio() {
  return (
    <div className="bg-card w-[90%] mx-auto relative pb-10">
      <h1 className="text-3xl lg:text-5xl font-extrabold text-blue-500 text-center">
        Portfolio
      </h1>
      <p className="text-center max-w-md mx-auto mb-10">
        Some of our clients/partners have agreed to list their websites/products
        (you can check them out)
      </p>
      <div>
        <Tabs defaultValue="all" className=" w-[90%] mx-auto">
          <TabsList
            className="w-full lg:px-24 px-2 overflow-scroll flex flex-col h-auto md:flex-row"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <TabsTrigger
              value="all"
              className="relative flex justify-center gap-2
             data-[state=active]:bg-transparent
             data-[state=active]:after:content-['']
             data-[state=active]:after:absolute
             data-[state=active]:after:left-0
             data-[state=active]:after:right-0
             data-[state=active]:after:h-[2px]
             data-[state=active]:after:bg-blue-500
             data-[state=active]:after:-bottom-1"
            >
              All
            </TabsTrigger>

            <TabsTrigger
              value="branding"
              className="relative flex justify-center gap-2
             data-[state=active]:bg-transparent
             data-[state=active]:after:content-['']
             data-[state=active]:after:absolute
             data-[state=active]:after:left-0
             data-[state=active]:after:right-0
             data-[state=active]:after:h-[2px]
             data-[state=active]:after:bg-blue-500
             data-[state=active]:after:-bottom-1"
            >
              Branding
            </TabsTrigger>
            <TabsTrigger
              value="ui/ux"
              className="relative flex justify-center gap-2
             data-[state=active]:bg-transparent
             data-[state=active]:after:content-['']
             data-[state=active]:after:absolute
             data-[state=active]:after:left-0
             data-[state=active]:after:right-0
             data-[state=active]:after:h-[2px]
             data-[state=active]:after:bg-blue-500
             data-[state=active]:after:-bottom-1"
            >
              UI/UX
            </TabsTrigger>
            <TabsTrigger
              value="development"
              className="relative flex justify-center gap-2
             data-[state=active]:bg-transparent
             data-[state=active]:after:content-['']
             data-[state=active]:after:absolute
             data-[state=active]:after:left-0
             data-[state=active]:after:right-0
             data-[state=active]:after:h-[2px]
             data-[state=active]:after:bg-blue-500
             data-[state=active]:after:-bottom-1"
            >
              Development
            </TabsTrigger>
            <TabsTrigger
              value="cyber security"
              className="relative flex justify-center gap-2
             data-[state=active]:bg-transparent
             data-[state=active]:after:content-['']
             data-[state=active]:after:absolute
             data-[state=active]:after:left-0
             data-[state=active]:after:right-0
             data-[state=active]:after:h-[2px]
             data-[state=active]:after:bg-blue-500
             data-[state=active]:after:-bottom-1"
            >
              Cyber Security
            </TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="w-full">
            <AllProjects />
          </TabsContent>
          <TabsContent value="branding" className="w-full">
            <BrandingProjects />
          </TabsContent>
          <TabsContent value="ui/ux" className="w-full">
            <UIUXProjects />
          </TabsContent>
          <TabsContent value="development" className="w-full">
            <DevelopmentProjects />
          </TabsContent>
          <TabsContent value="cyber security" className="w-full">
            <CybersecurityProjects />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
