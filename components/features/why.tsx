import {
  LoaderPinwheel,
  MessageCircleHeart,
  Rocket,
  Timer,
} from "lucide-react";
import {
  Timeline,
  TimelineContent,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "../ui/timeline";

const items = [
  {
    title: "Client Oriented",
    text: "We feel putting people first isn’t just the right way to do business, it’s the right thing, period!",
    icon: LoaderPinwheel,
  },
  {
    title: "Expertise",
    text: "We exercise our expertise, as well as our industry know-how, so as to develop an award-winning and performance-driven products for your business.",
    icon: Rocket,
  },
  {
    title: "Satisfaction",
    text: "We prioritize our clients’ satisfaction and invest the time to learn your business, products, and goals.",
    icon: Timer,
  },
  {
    title: "Result",
    text: "We are performance driven, and as your partner, you can trust us to create a product that satisfies your customers.",
    icon: MessageCircleHeart,
  },
];

export default function Why() {
  return (
    <div className="w-[90%] mx-auto bg-popover py-16">
      <div className="w-full py-32 px-16">
        <h1 className="text-2xl lg:text-4xl font-extrabold text-blue-500 text-center">
          Why build with us?
        </h1>
        <p className="text-center max-w-md mx-auto">
          These are what we do at webBase that you might not experience in other
          Software development companies
        </p>
      </div>
      <div className="flex flex-col lg:flex-row justify-center items-center gap-12">
        <div className="w-full lg:w-[50%] max-w-sm">
          <Timeline>
            <TimelineItem>
              <TimelineContent>
                <TimelineTime>24/7</TimelineTime>
                <TimelineTitle>Customer Support</TimelineTitle>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineContent>
                <TimelineTime>5 min</TimelineTime>
                <TimelineTitle>Average Response Time</TimelineTitle>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineContent>
                <TimelineTime>Dedicated</TimelineTime>
                <TimelineTitle>R&D Team</TimelineTitle>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineContent>
                <TimelineTime>Round the clock</TimelineTime>
                <TimelineTitle>Security Monitoring</TimelineTitle>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineContent>
                <TimelineTitle>3 Months free maintenance</TimelineTitle>
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        </div>
        <div className="max-w-xs flex flex-col gap-6 mt-10  w-full lg:w-[50%]">
          {items.map((item, index) => (
            <div
              className="flex justify-center items-center gap-4 w-full"
              key={index}
            >
              <div className="w-16 h-16 rounded-full bg-card flex justify-center items-center">
                <item.icon className="text-blue-500 size-8" />
              </div>
              <div className="flex flex-col items-start gap-1 w-[80%]">
                <h1>{item.title}</h1>
                <p className="text-sm">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
