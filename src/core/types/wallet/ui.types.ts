import React from "react";

// Base props for all UI components
export interface BaseUIProps {
  children?: React.ReactNode;
  className?: string;
}

// Dialog component types
export interface DialogProps extends BaseUIProps {
  open: boolean;
}

export type DialogContentProps = BaseUIProps;
export type DialogHeaderProps = BaseUIProps;
export type DialogTitleProps = BaseUIProps;
export type DialogFooterProps = BaseUIProps;

// Button component types
export interface ButtonProps extends BaseUIProps {
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: string;
  disabled?: boolean;
  loading?: boolean;
}

// Input component types
export interface InputProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
  type?: string;
  required?: boolean;
  id?: string;
}

// Label component types
export interface LabelProps {
  children: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
}

// Select component types
export interface SelectProps extends BaseUIProps {
  value?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
}

export interface SelectItemProps extends BaseUIProps {
  value: string;
}

export type SelectTriggerProps = BaseUIProps;
export type SelectContentProps = BaseUIProps;
export interface SelectValueProps {
  placeholder?: string;
}

// Textarea component types
export interface TextareaProps {
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  className?: string;
  id?: string;
  required?: boolean;
  rows?: number;
}
