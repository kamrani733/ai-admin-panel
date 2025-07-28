"use client";

import * as React from "react";

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  sideOffset?: number;
  className?: string;
}

const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  side = "top",
  sideOffset = 0,
  className = "",
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLDivElement>(null);

  const handleClick = () => {
    setIsOpen((prev) => !prev);
  };

  React.useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  const positionStyles: Record<string, string> = {
    top: `bottom-[calc(100%_+_${sideOffset}px)] left-1/2 -translate-x-1/2`,
    bottom: `top-[calc(100%_+_${sideOffset}px)] left-1/2 -translate-x-1/2`,
    left: `right-[calc(100%_+_${sideOffset}px)] top-1/2 -translate-y-1/2`,
    right: `left-[calc(100%_+_${sideOffset}px)] top-1/2 -translate-y-1/2`,
  };

  const arrowStyles: Record<string, string> = {
    top: "bottom-[-5px] left-1/2 -translate-x-1/2 rotate-45",
    bottom: "top-[-5px] left-1/2 -translate-x-1/2 rotate-45",
    left: "right-[-5px] top-1/2 -translate-y-1/2 rotate-45",
    right: "left-[-5px] top-1/2 -translate-y-1/2 rotate-45",
  };

  return (
    <div className="relative inline-block">
      <div ref={triggerRef} onClick={handleClick}>
        {children}
      </div>
      {isOpen && (
        <div
          className={`absolute z-50 w-fit rounded-md bg-black text-white px-3 py-1.5 text-xs text-balance transition-all duration-200 ease-in-out ${
            isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"
          } ${positionStyles[side]} ${className}`}
        >
          {content}
          <div
            className={`absolute size-2.5 bg-black rotate-45 rounded-[2px] ${arrowStyles[side]}`}
          />
        </div>
      )}
    </div>
  );
};

export { Tooltip };
