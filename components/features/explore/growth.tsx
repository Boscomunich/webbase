import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Cloud,
  Database,
  Eye,
  LockKeyhole,
  Percent,
} from "lucide-react";

export function Growth() {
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
        <Tabs defaultValue="digital-marketing" className=" w-[90%] mx-auto">
          <TabsList
            className="w-full px-2 overflow-scroll bg-transparent"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <TabsTrigger
              value="digital-marketing"
              className="flex justify-center gap-2"
            >
              <Percent />
              Digital marketing
            </TabsTrigger>
            <TabsTrigger
              value="data-analysis"
              className="flex justify-center gap-2"
            >
              <Database />
              Data Analysis
            </TabsTrigger>
            <TabsTrigger value="cloud" className="flex justify-center gap-2">
              <Cloud />
              Cloud
            </TabsTrigger>
          </TabsList>
          <TabsContent value="digital-marketing" className="w-full">
            <Card className="card h-[600px] md:h-[500px] lg:h-[400px]">
              <CardHeader>
                <CardTitle>Digital Marketing Solutions</CardTitle>
                <CardDescription>
                  Elevate your online presence with our comprehensive digital
                  marketing strategies
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <p>
                  We firmly believe that the visibility of a business
                  significantly shapes its success, and we incessantly innovate
                  to keep in tune with the ever-evolving world of digital media.
                </p>
                <p>
                  Digital marketing at Megaexe typically involves building a
                  robust online presence, crafting tailored marketing campaigns,
                  and optimizing web platforms for better visibility. These
                  tools help businesses reach and engage with their audiences
                  effectively.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="cloud" className="w-full">
            <Card className="card h-[800px] md:h-[700px] lg:h-[450px]">
              <CardHeader>
                <CardTitle>Cloud Management Services</CardTitle>
                <CardDescription>
                  Optimize your cloud infrastructure with our expert management
                  solutions
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <p>
                  In today's digital landscape, efficient cloud management is
                  the backbone of business scalability. We specialize in
                  streamlining cloud operations to ensure maximum performance
                  and cost-efficiency.
                </p>
                <p>
                  Our cloud management services include infrastructure
                  monitoring, automated scaling, security compliance, and 24/7
                  support. We help businesses harness the full potential of
                  their cloud environments while maintaining robust security and
                  optimal resource utilization.
                </p>
                <ul className="grid gap-3 list-disc pl-5">
                  <li>
                    <strong>Cloud Infrastructure Optimization</strong> -
                    Right-sizing resources for performance and cost
                  </li>
                  <li>
                    <strong>Security & Compliance</strong> - Enterprise-grade
                    protection and regulatory adherence
                  </li>
                  <li>
                    <strong>Automated Scaling</strong> - Dynamic resource
                    allocation based on demand
                  </li>
                  <li>
                    <strong>Migration Services</strong> - Seamless transition to
                    cloud platforms
                  </li>
                  <li>
                    <strong>24/7 Monitoring</strong> - Proactive issue detection
                    and resolution
                  </li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="data-analysis" className="w-full">
            <Card className="card h-[600px] md:h-[500px] lg:h-[400px]">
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
