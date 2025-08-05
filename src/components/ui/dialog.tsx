"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { XIcon } from "lucide-react";

interface DialogProps {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Dialog: React.FC<DialogProps> = ({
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
    <DialogContext.Provider value={{ open, setOpen: handleOpenChange }}>
      {children}
    </DialogContext.Provider>
  );
};

interface DialogTriggerProps {
  children: React.ReactNode;
  className?: string;
}

const DialogTrigger: React.FC<DialogTriggerProps> = ({
  children,
  className,
}) => {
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

const DialogContent: React.FC<DialogContentProps> = ({
  children,
  className,
}) => {
  const { open, setOpen } = React.useContext(DialogContext);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = "0px";
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [open]);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [setOpen, open]);

  if (!open || !mounted) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center">
      <DialogOverlay />
      <div
        className={`relative z-[100000] w-full max-w-[calc(100%-2rem)] sm:max-w-lg bg-white dark:bg-gray-800 rounded-lg p-6 shadow-xl transform transition-all duration-200 max-h-[90vh] overflow-y-auto ${
          open ? "opacity-100 scale-100" : "opacity-0 scale-95"
        } ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
        <button
          className="absolute top-4 right-4 opacity-70 hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:outline-none rounded-xs transition-opacity z-[100001]"
          onClick={() => setOpen(false)}
          aria-label="Close"
        >
          <XIcon className="size-4" />
        </button>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

const DialogOverlay: React.FC<{ className?: string }> = ({ className }) => {
  const { setOpen } = React.useContext(DialogContext);
  return (
    <div
      className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-200 ${
        className || ""
      }`}
      onClick={() => setOpen(false)}
    />
  );
};

const DialogClose: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const { setOpen } = React.useContext(DialogContext);
  return (
    <button className={className} onClick={() => setOpen(false)}>
      {children}
    </button>
  );
};

const DialogHeader: React.FC<React.ComponentProps<"div">> = ({
  className,
  ...props
}) => {
  return (
    <div
      className={`flex flex-col gap-2 text-center sm:text-left ${
        className || ""
      }`}
      {...props}
    />
  );
};

const DialogFooter: React.FC<React.ComponentProps<"div">> = ({
  className,
  ...props
}) => {
  return (
    <div
      className={`flex flex-col-reverse gap-2 sm:flex-row sm:justify-end ${
        className || ""
      }`}
      {...props}
    />
  );
};

const DialogTitle: React.FC<React.ComponentProps<"h2">> = ({
  className,
  ...props
}) => {
  return (
    <h2
      className={`text-lg leading-none font-semibold ${className || ""}`}
      {...props}
    />
  );
};

const DialogDescription: React.FC<React.ComponentProps<"p">> = ({
  className,
  ...props
}) => {
  return (
    <p className={`text-sm text-gray-500 ${className || ""}`} {...props} />
  );
};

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
