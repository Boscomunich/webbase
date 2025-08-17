import * as React from "react";
import { cn } from "@/lib/utils";

interface TimelineProps extends React.OlHTMLAttributes<HTMLOListElement> {}

const Timeline = React.forwardRef<HTMLOListElement, TimelineProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className="relative max-w-4xl mx-auto">
        {/* Central vertical line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-600 transform -translate-x-1/2" />

        <ol
          ref={ref}
          className={cn("relative space-y-20", className)}
          {...props}
        >
          {React.Children.map(children, (child, index) => {
            if (React.isValidElement(child)) {
              return React.cloneElement(child, {
                key: index,
                // @ts-ignore
                position: index % 2 === 0 ? "left" : "right",
                index: index + 1,
              });
            }
            return child;
          })}
        </ol>
      </div>
    );
  }
);
Timeline.displayName = "Timeline";

interface TimelineItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
  position?: "left" | "right";
  index?: number;
}

const TimelineItem = React.forwardRef<HTMLLIElement, TimelineItemProps>(
  ({ className, position = "left", index, children, ...props }, ref) => {
    return (
      <li
        ref={ref}
        className={cn("relative h-20 flex items-center", className)}
        {...props}
      >
        {/* Numbered circle - always centered */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-white text-lg z-10">
          {index}
        </div>

        {/* Content - simple left or right positioning */}
        {position === "left" && (
          <div className="absolute right-1/2 pr-10 text-right">{children}</div>
        )}

        {position === "right" && (
          <div className="absolute left-1/2 pl-10 text-left">{children}</div>
        )}
      </li>
    );
  }
);
TimelineItem.displayName = "TimelineItem";

interface TimelineContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const TimelineContent = React.forwardRef<HTMLDivElement, TimelineContentProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn("", className)} {...props} />;
  }
);
TimelineContent.displayName = "TimelineContent";

interface TimelineTimeProps extends React.HTMLAttributes<HTMLSpanElement> {}

const TimelineTime = React.forwardRef<HTMLSpanElement, TimelineTimeProps>(
  ({ className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn("text-cyan-400 text-lg block mb-2", className)}
        {...props}
      />
    );
  }
);
TimelineTime.displayName = "TimelineTime";

interface TimelineTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

const TimelineTitle = React.forwardRef<HTMLHeadingElement, TimelineTitleProps>(
  ({ className, ...props }, ref) => {
    return (
      <h3
        ref={ref}
        className={cn("text-white text-lg", className)}
        {...props}
      />
    );
  }
);
TimelineTitle.displayName = "TimelineTitle";

interface TimelineDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {}

const TimelineDescription = React.forwardRef<
  HTMLParagraphElement,
  TimelineDescriptionProps
>(({ className, ...props }, ref) => {
  return (
    <p ref={ref} className={cn("text-gray-300 mt-2", className)} {...props} />
  );
});
TimelineDescription.displayName = "TimelineDescription";

export {
  Timeline,
  TimelineItem,
  TimelineContent,
  TimelineTime,
  TimelineTitle,
  TimelineDescription,
};
