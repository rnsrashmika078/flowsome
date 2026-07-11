import React, { ReactNode } from "react";

export function Message({
  className,
  align = "start",
  children,
}: React.ComponentProps<"div"> & {
  align?: "start" | "end" | "center";
  ReactNode?: ReactNode;
}) {
  const justifyStyles = `justify-${align}`;

  return (
    <div className={`flex  ${className} ${justifyStyles}`}>{children}</div>
  );
}

export function Bubble({
  className,
  align = "start",
  variant = "default",
  children,
}: React.ComponentProps<"div"> & {
  align?: "start" | "end" | "center";
  variant?: "muted" | "default" | "outline";
  children?: ReactNode;
}) {
  const justifyStyles = `justify-${align}`;

  const variantsStyle = {
    default: "bg-accent-foreground text-accent",
    muted: "bg-secondary",
    outline: "bg-transparent",
  };
  return (
    <div
      className={`${className} ${justifyStyles} ${variantsStyle[variant]} p-3 rounded-2xl custom-scrollbar`}
    >
      {children}
    </div>
  );
}
