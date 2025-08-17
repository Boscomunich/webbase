import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeXml, Cpu, Network } from "lucide-react";

export function Software() {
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
        <Tabs defaultValue="web" className=" w-[90%] mx-auto">
          <TabsList
            className="w-full px-2 overflow-scroll bg-transparent"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <TabsTrigger value="web" className="flex justify-center gap-2">
              <CodeXml />
              Web Development
            </TabsTrigger>
            <TabsTrigger value="software" className="flex justify-center gap-2">
              <Cpu />
              Software Development
            </TabsTrigger>
            <TabsTrigger
              value="blockchain"
              className="flex justify-center gap-2"
            >
              <Network />
              Blockchain Development
            </TabsTrigger>
          </TabsList>
          <TabsContent value="web" className="w-full">
            <Card className="card h-[600px] md:h-[500px] lg:h-[400px]">
              <CardHeader>
                <CardTitle>Web Development</CardTitle>
                <CardDescription>
                  We offer the best website services
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                Software development is the hallmark of what we do at Megaexe.
                We believe all businesses are shapen by great products. And we
                keep innovating to keep up to speed with the ever-changing
                business landscape. Typical Web development can include creating
                a Website/Web application, which can serve as a Solution,
                Software as a Service (SaaS), Platform as a Service (PaaS), and
                internet of things. Picture having your e-learning platform
                built or our recent project to develop a highly scalable
                platform for dropshipping and storefronts.
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="software" className="w-full">
            <Card className="card h-[600px] md:h-[500px] lg:h-[400px]">
              <CardHeader>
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
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="blockchain" className="w-full">
            <Card className="card h-[800px] md:h-[700px] lg:h-[450px]">
              <CardHeader>
                <CardTitle>Blockchain Development</CardTitle>
                <CardDescription>
                  We offer all kinds of blockchain developemt serevices
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <p>
                  Blockchain Development may seem new, but we are on top of the
                  game with recent advancements. Businesses venturing into
                  Blockchain development understand the intricacies that come
                  with it. They choose from a variety of options, including:
                </p>

                <ul className="grid gap-3 list-disc pl-5">
                  <li>
                    <strong>DApps Development</strong> - Decentralized
                    applications built on Ethereum, Solana, or other blockchains
                  </li>
                  <li>
                    <strong>Smart Contract Deployment</strong> - Secure, audited
                    contracts for DeFi, DAOs, and automated transactions
                  </li>
                  <li>
                    <strong>Crypto Wallet (DEX and CEX)</strong> - Custom wallet
                    solutions for decentralized and centralized exchanges
                  </li>
                  <li>
                    <strong>Cryptocurrency Token</strong> - Token creation
                    (ERC-20, BEP-20, etc.) for payments and governance
                  </li>
                  <li>
                    <strong>NFT Marketplaces</strong> - End-to-end platforms for
                    minting, trading, and managing digital assets
                  </li>
                </ul>

                <p>
                  Prepare your business for the next phase of the internet -
                  where your data is trustless, secured, interoperable, and
                  decentralized.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
