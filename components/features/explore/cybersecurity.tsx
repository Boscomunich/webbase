import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader, Search } from "lucide-react";

export function Cybersecurity() {
  return (
    <div className="lg:w-[80%] w-full mb-10">
      <div
        className=" w-full flex flex-col items-center py-10 rounded-2xl border border-white"
        style={{
          backgroundImage: "url('/service-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: "#0f143a",
          backgroundBlendMode: "overlay",
        }}
      >
        <h1 className="text-3xl font-semibold">Branding</h1>
        <Tabs defaultValue="cyber" className=" w-[90%] mx-auto">
          <TabsList
            className="w-full px-2 overflow-scroll bg-transparent"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <TabsTrigger value="cyber" className="flex justify-center gap-2">
              <Search />
              Cybersecurity Services
            </TabsTrigger>
            <TabsTrigger value="shop" className="flex justify-center gap-2">
              <Loader />
              webBase Cyber Shop
            </TabsTrigger>
          </TabsList>
          <TabsContent value="cyber" className="w-full">
            <Card className="card h-[600px] md:h-[500px] lg:h-[400px]">
              <CardHeader>
                <CardTitle>Cybersecurity Services</CardTitle>
                <CardDescription>
                  We offer top cybersecurity services
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                Securing the digital frontier is the cornerstone of our
                operations. A business’s strength is greatly influenced by its
                level of security, which we tirelessly strive to perfect,
                adapting to the constantly shifting world of online threats. A
                typical Cybersecurity initiative may involve establishing robust
                defense systems, Risk Management, Penetration Testing, Network
                Security, Data Protection, or implementing best-practice
                protocols. . These systems fortify your operations and ensure
                the safety of your clientele’s data. We also combine this with
                our Data analysis models to prevent businesses from being
                treated.
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="shop" className="w-full">
            <Card className="card h-[600px] md:h-[500px] lg:h-[400px]">
              {/* <CardHeader>
                <CardTitle>Software Development</CardTitle>
                <CardDescription>
                  We offer custom software solutions
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                Businesses can make their products more personalized and
                accessible to a wide range of customers by building a Mobile or
                Desktop application. This is a scaling strategy for companies
                with a Web application to offer their services. Or as a new
                product for companies looking to break into new or existing
                markets. Typical Software Applications can include a Mobile app
                for Android or IOS, a Desktop app for PC and Mac, and Linux.
              </CardContent> */}
              <h1 className="text-4xl font-bold text-center align-middle">
                Coming Soon
              </h1>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
