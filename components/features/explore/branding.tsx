import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Eye, LockKeyhole } from "lucide-react";

export function Branding() {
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
        <Tabs defaultValue="graphic-design" className=" w-[90%] mx-auto">
          <TabsList
            className="w-full px-2 overflow-scroll bg-transparent"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <TabsTrigger
              value="graphic-design"
              className="flex justify-center gap-2"
            >
              <Eye />
              Graphic design
            </TabsTrigger>
            <TabsTrigger
              value="product-design"
              className="flex justify-center gap-2"
            >
              <LockKeyhole />
              Product Design
            </TabsTrigger>
            <TabsTrigger
              value="brand-guideline"
              className="flex justify-center gap-2"
            >
              <BookOpen />
              Brand Guideline
            </TabsTrigger>
          </TabsList>
          <TabsContent value="graphic-design" className="w-full">
            <Card className="card h-[600px] md:h-[500px] lg:h-[400px]">
              <CardHeader>
                <CardTitle>Graphic Design</CardTitle>
                <CardDescription>
                  We offer graphic designs alongside software development
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                At webBase, we render Graphics design as a “Pack” alongside
                Software development and/or Digital Marketing. In our recent
                project with AMCEC, we offered logo design alongside with the
                development of the Web application. We started with research,
                making sure we observe all the tiny details relating to the
                business; it’s customers, competitors, unique selling point,
                vision, mission and goals. Our, adept team have to include all
                the findings in an ideation session, where we make up to, 3-4
                sketches of the proposed design. Once accepted by the project
                sponsor, the logo/flyer will be designed, with precision and
                iterative process, until the final result is accepted.
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="product-design" className="w-full">
            <Card className="card h-[600px] md:h-[500px] lg:h-[400px]">
              <CardHeader>
                <CardTitle>Products Design</CardTitle>
                <CardDescription>
                  We offer Product designs alongside software development
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                Product Designing (UIUX) is a critical part of any great
                software we build. At webBase, we commonly offer Product Design
                as a “Pack” alongside Software / Blockchain development or as a
                standalone solution. In a recent project with Home of Victory
                (HOV), we planned to develop a chatting platform. We analyzed
                business needs as usual, created use cases /scenario, user
                story, acceptance criteria, then a low_fi version of the UI. We
                would walk the project sponsor through this initial design,
                which after acceptance, a high fidelity prototype will be
                crated, which depicts the best way the product will work.
                Businesses, can choose to turn this prototype into an MVP, or
                advance into development of the product.
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="brand-guideline" className="w-full">
            <Card className="card h-[600px] md:h-[500px] lg:h-[400px]">
              <CardHeader>
                <CardTitle>Brand Guideline</CardTitle>
                <CardDescription>Brand Guidline as Service</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                Brand Guidelines encompasses everything your company needs to
                stand out in the business world (Both online and offline). We
                usually offer free logo and brand style guides to businesses if
                we are building a software for them. Your Brand Guidelines
                include:
                <ul className="list-disc list-inside mt-2">
                  <li>Brand Story and Logo Guidelines</li>
                  <li>Brand Color Palette</li>
                  <li>Typography and Font Guidelines</li>
                  <li>Image Guidelines</li>
                  <li>Brand Voice and Tone</li>
                  <li>Visual Identity and Iconography</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
