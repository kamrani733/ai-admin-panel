"use client";

import * as React from "react";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";

interface DropdownMenuProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({
  children,
  open: controlledOpen,
  onOpenChange,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : isOpen;

  const handleOpenChange = (newOpen: boolean) => {
    if (isControlled) {
      onOpenChange?.(newOpen);
    } else {
      setIsOpen(newOpen);
    }
  };

  return (
    <DropdownMenuContext.Provider value={{ open, setOpen: handleOpenChange }}>
      {children}
    </DropdownMenuContext.Provider>
  );
};

interface DropdownMenuTriggerProps {
  children: React.ReactNode;
  className?: string;
}

const DropdownMenuTrigger: React.FC<DropdownMenuTriggerProps> = ({
  children,
  className,
}) => {
  const { setOpen } = React.useContext(DropdownMenuContext);
  return (
    <div
      className={`cursor-pointer ${className || ""}`}
      onClick={() => setOpen(true)}
    >
      {children}
    </div>
  );
};

interface DropdownMenuContentProps {
  children: React.ReactNode;
  className?: string;
  side?: "top" | "right" | "bottom" | "left";
  sideOffset?: number;
}

const DropdownMenuContent: React.FC<DropdownMenuContentProps> = ({
  children,
  className,
  side = "bottom",
  sideOffset = 4,
}) => {
  const { open, setOpen } = React.useContext(DropdownMenuContext);
  const triggerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [setOpen]);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [setOpen]);

  if (!open) return null;

  const positionStyles: Record<string, string> = {
    top: `bottom-[calc(100%_+_${sideOffset}px)] left-0`,
    bottom: `top-[calc(100%_+_${sideOffset}px)] left-0`,
    left: `right-[calc(100%_+_${sideOffset}px)] top-0`,
    right: `left-[calc(100%_+_${sideOffset}px)] top-0`,
  };

  return (
    <div ref={triggerRef} className="relative">
      <div
        className={`absolute z-50 min-w-[8rem] max-h-[300px] left-[-160px] overflow-y-auto overflow-x-hidden rounded-md border bg-white text-black p-1 shadow-md transition-all duration-200 ${
          open ? "opacity-100 scale-100" : "opacity-0 scale-95"
        } ${positionStyles[side]} ${className || ""}`}
      >
        {children}
      </div>
    </div>
  );
};

interface DropdownMenuGroupProps {
  children: React.ReactNode;
}

const DropdownMenuGroup: React.FC<DropdownMenuGroupProps> = ({ children }) => {
  return <div>{children}</div>;
};

interface DropdownMenuItemProps {
  children: React.ReactNode;
  className?: string;
  inset?: boolean;
  variant?: "default" | "destructive";
  disabled?: boolean;
  onSelect?: () => void;
}

const DropdownMenuItem: React.FC<DropdownMenuItemProps> = ({
  children,
  className,
  inset,
  variant = "default",
  disabled,
  onSelect,
}) => {
  const { setOpen } = React.useContext(DropdownMenuContext);
  return (
    <div
      className={`relative flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm select-none outline-none cursor-pointer ${
        disabled
          ? "opacity-50 pointer-events-none"
          : "hover:bg-gray-100 focus:bg-gray-100"
      } ${
        variant === "destructive"
          ? "text-red-600 hover:bg-red-100/20"
          : "text-black"
      } ${inset ? "pl-8" : ""} ${className || ""}`}
      onClick={() => {
        if (!disabled) {
          onSelect?.();
          setOpen(false);
        }
      }}
    >
      {children}
    </div>
  );
};

interface DropdownMenuCheckboxItemProps {
  children: React.ReactNode;
  className?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}

const DropdownMenuCheckboxItem: React.FC<DropdownMenuCheckboxItemProps> = ({
  children,
  className,
  checked = false,
  onCheckedChange,
  disabled,
}) => {
  const { setOpen } = React.useContext(DropdownMenuContext);
  return (
    <div
      className={`relative flex items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm select-none outline-none cursor-pointer ${
        disabled
          ? "opacity-50 pointer-events-none"
          : "hover:bg-gray-100 focus:bg-gray-100"
      } ${className || ""}`}
      onClick={() => {
        if (!disabled) {
          onCheckedChange?.(!checked);
          setOpen(false);
        }
      }}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {checked && <CheckIcon className="size-4" />}
      </span>
      {children}
    </div>
  );
};

interface DropdownMenuRadioGroupProps {
  children: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
}

const DropdownMenuRadioGroup: React.FC<DropdownMenuRadioGroupProps> = ({
  children,
  value,
  onValueChange,
}) => {
  return (
    <DropdownMenuRadioGroupContext.Provider value={{ value, onValueChange }}>
      <div>{children}</div>
    </DropdownMenuRadioGroupContext.Provider>
  );
};

interface DropdownMenuRadioItemProps {
  children: React.ReactNode;
  className?: string;
  value: string;
  disabled?: boolean;
}

const DropdownMenuRadioItem: React.FC<DropdownMenuRadioItemProps> = ({
  children,
  className,
  value,
  disabled,
}) => {
  const { setOpen } = React.useContext(DropdownMenuContext);
  const { value: groupValue, onValueChange } = React.useContext(
    DropdownMenuRadioGroupContext
  );
  const isSelected = groupValue === value;

  return (
    <div
      className={`relative flex items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm select-none outline-none cursor-pointer ${
        disabled
          ? "opacity-50 pointer-events-none"
          : "hover:bg-gray-100 focus:bg-gray-100"
      } ${className || ""}`}
      onClick={() => {
        if (!disabled) {
          onValueChange?.(value);
          setOpen(false);
        }
      }}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {isSelected && <CircleIcon className="size-2 fill-current" />}
      </span>
      {children}
    </div>
  );
};

interface DropdownMenuLabelProps {
  children: React.ReactNode;
  className?: string;
  inset?: boolean;
}

const DropdownMenuLabel: React.FC<DropdownMenuLabelProps> = ({
  children,
  className,
  inset,
}) => {
  return (
    <div
      className={`px-2 py-1.5 text-sm font-medium ${inset ? "pl-8" : ""} ${
        className || ""
      }`}
    >
      {children}
    </div>
  );
};

interface DropdownMenuSeparatorProps {
  className?: string;
}

const DropdownMenuSeparator: React.FC<DropdownMenuSeparatorProps> = ({
  className,
}) => {
  return <div className={`-mx-1 my-1 h-px bg-gray-200 ${className || ""}`} />;
};

interface DropdownMenuShortcutProps {
  children: React.ReactNode;
  className?: string;
}

const DropdownMenuShortcut: React.FC<DropdownMenuShortcutProps> = ({
  children,
  className,
}) => {
  return (
    <span
      className={`ml-auto text-xs tracking-widest text-gray-500 ${
        className || ""
      }`}
    >
      {children}
    </span>
  );
};

interface DropdownMenuSubProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DropdownMenuSub: React.FC<DropdownMenuSubProps> = ({
  children,
  open: controlledOpen,
  onOpenChange,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : isOpen;

  const handleOpenChange = (newOpen: boolean) => {
    if (isControlled) {
      onOpenChange?.(newOpen);
    } else {
      setIsOpen(newOpen);
    }
  };

  return (
    <DropdownMenuSubContext.Provider
      value={{ open, setOpen: handleOpenChange }}
    >
      {children}
    </DropdownMenuSubContext.Provider>
  );
};

interface DropdownMenuSubTriggerProps {
  children: React.ReactNode;
  className?: string;
  inset?: boolean;
}

const DropdownMenuSubTrigger: React.FC<DropdownMenuSubTriggerProps> = ({
  children,
  className,
  inset,
}) => {
  const { setOpen } = React.useContext(DropdownMenuSubContext);
  return (
    <div
      className={`flex items-center rounded-sm px-2 py-1.5 text-sm select-none outline-none cursor-pointer hover:bg-gray-100 focus:bg-gray-100 ${
        inset ? "pl-8" : ""
      } ${className || ""}`}
      onClick={() => setOpen(true)}
    >
      {children}
      <ChevronRightIcon className="ml-auto size-4" />
    </div>
  );
};

interface DropdownMenuSubContentProps {
  children: React.ReactNode;
  className?: string;
}

const DropdownMenuSubContent: React.FC<DropdownMenuSubContentProps> = ({
  children,
  className,
}) => {
  const { open, setOpen } = React.useContext(DropdownMenuSubContext);
  const triggerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [setOpen]);

  if (!open) return null;

  return (
    <div ref={triggerRef} className="relative">
      <div
        className={`absolute z-50 min-w-[8rem] rounded-md border bg-white text-black p-1 shadow-lg transition-all duration-200 ${
          open ? "opacity-100 scale-100" : "opacity-0 scale-95"
        } left-full top-0 ${className || ""}`}
      >
        {children}
      </div>
    </div>
  );
};

const DropdownMenuContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
}>({
  open: false,
  setOpen: () => {},
});

const DropdownMenuRadioGroupContext = React.createContext<{
  value?: string;
  onValueChange?: (value: string) => void;
}>({});

const DropdownMenuSubContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
}>({
  open: false,
  setOpen: () => {},
});

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
