import type { ReactNode } from "react";
import { cn } from "../lib/utils";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-16", className)}>{children}</div>;
}
