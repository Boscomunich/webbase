import { BookOpen, Check, CircleAlert, Database } from "lucide-react";

const partnershipItems = [
  {
    text: "PRODUCT Solving a pain-point",
    icon: <CircleAlert />,
  },
  {
    text: "IDEA HAS Proven product-market fit",
    icon: <Check />,
  },
  {
    text: "KNOWLEDGE OF AUDIENCE AND end market",
    icon: <BookOpen />,
  },
  {
    text: "ABILITY TO ADAPT TO NEW TECHNOLOGIES (R&D)",
    icon: <Database />,
  },
];

export default function Partnership() {
  return (
    <div className="w-[90%] mx-auto bg-card">
      <div className="w-full py-32 px-16">
        <h1 className="text-3xl lg:text-5xl font-extrabold text-blue-500 text-center">
          Partnership
        </h1>
        <p className="text-center max-w-md mx-auto">
          We are excited about mission-critical companies with the following
          characteristics whose their vision and mission aligns perfectly with
          ours
        </p>
        <div className="flex justify-center flex-col lg:flex-row items-center gap-8 mt-16">
          {partnershipItems.map((items, index) => (
            <div
              className="w-[150px] h-[200px] bg-secondary flex flex-col items-center justify-center gap-2 text-center py-8 px-2 rounded-2xl"
              key={index}
            >
              {items.icon}
              <h1 className="text-sm">{items.text}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
