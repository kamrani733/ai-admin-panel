"use client";

import * as React from "react";
import { XIcon } from "lucide-react";

interface DialogProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Dialog: React.FC<DialogProps> = ({ children, open: controlledOpen, onOpenChange }) => {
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
    <DialogContext.Provider value={{ open, setOpen: handleOpenChange }}>
      {children}
    </DialogContext.Provider>
  );
};

interface DialogTriggerProps {
  children: React.ReactNode;
  className?: string;
}

const DialogTrigger: React.FC<DialogTriggerProps> = ({ children, className }) => {
  const { setOpen } = React.useContext(DialogContext);
  return (
    <div className={className} onClick={() => setOpen(true)}>
      {children}
    </div>
  );
};

interface DialogContentProps {
  children: React.ReactNode;
  className?: string;
}

const DialogContent: React.FC<DialogContentProps> = ({ children, className }) => {
  const { open, setOpen } = React.useContext(DialogContext);

  // Prevent body scroll when dialog is open
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape key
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

  return (
    <div className="fixed inset-0 z-50">
      <DialogOverlay />
      <div
        className={`fixed top-1/2 left-1/2 z-50 w-full max-w-[calc(100%-2rem)] sm:max-w-lg bg-white rounded-lg border p-6 shadow-lg transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
          open ? "opacity-100 scale-100" : "opacity-0 scale-95"
        } ${className}`}
      >
        {children}
        <button
          className="absolute top-4 right-4 opacity-70 hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:outline-none rounded-xs transition-opacity"
          onClick={() => setOpen(false)}
          aria-label="Close"
        >
          <XIcon className="size-4" />
        </button>
      </div>
    </div>
  );
};

const DialogOverlay: React.FC<{ className?: string }> = ({ className }) => {
  const { setOpen } = React.useContext(DialogContext);
  return (
    <div
      className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-200 ${
        className || ""
      }`}
      onClick={() => setOpen(false)}
    />
  );
};

const DialogClose: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  const { setOpen } = React.useContext(DialogContext);
  return (
    <button className={className} onClick={() => setOpen(false)}>
      {children}
    </button>
  );
};

const DialogHeader: React.FC<React.ComponentProps<"div">> = ({ className, ...props }) => {
  return (
    <div
      className={`flex flex-col gap-2 text-center sm:text-left ${className || ""}`}
      {...props}
    />
  );
};

const DialogFooter: React.FC<React.ComponentProps<"div">> = ({ className, ...props }) => {
  return (
    <div
      className={`flex flex-col-reverse gap-2 sm:flex-row sm:justify-end ${className || ""}`}
      {...props}
    />
  );
};

const DialogTitle: React.FC<React.ComponentProps<"h2">> = ({ className, ...props }) => {
  return (
    <h2 className={`text-lg leading-none font-semibold ${className || ""}`} {...props} />
  );
};

const DialogDescription: React.FC<React.ComponentProps<"p">> = ({ className, ...props }) => {
  return <p className={`text-sm text-gray-500 ${className || ""}`} {...props} />;
};

// Context to manage dialog state
const DialogContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
}>({
  open: false,
  setOpen: () => {},
});

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
};