import React from "react";
import { Slot } from "@radix-ui/react-slot";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  children: React.ReactNode;
  asChild?: boolean;
}

export const Button = ({
  children,
  variant = "primary",
  className = "",
  asChild = false,
  ...props
}: ButtonProps) => {
  const variants = {
    primary:
      "bg-lime text-ink border-ink shadow-[4px_4px_0_0_var(--paper)] hover:shadow-[7px_7px_0_0_var(--paper)]",
    outline:
      "bg-transparent text-paper border-paper/45 hover:border-paper hover:bg-paper hover:text-ink",
    ghost:
      "bg-transparent text-paper/60 border-transparent hover:text-paper",
  };

  const Component = asChild ? Slot : "button";

  return (
    <Component
      className={`press group inline-flex items-center justify-center gap-2 border-2 px-5 py-3 font-mono text-[11px] font-bold uppercase leading-none tracking-[0.14em] ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};
