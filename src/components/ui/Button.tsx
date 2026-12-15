import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn, trackReflection } from "../../lib/utils";

type SharedProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  className?: string;
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type LinkButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    to: string;
    href?: never;
  };

type AnchorButtonProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: never;
  };

const variants = {
  primary: "polished polished-light border-white/80 bg-text-primary text-black hover:bg-white",
  secondary: "polished border-white/20 bg-white/[0.055] text-text-primary shadow-[inset_0_1px_0_#ffffff14] backdrop-blur-md hover:border-white/40 hover:bg-white/10",
  ghost: "border-transparent text-text-secondary hover:text-white",
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition duration-200 motion-safe:hover:-translate-y-0.5 active:translate-y-0 sm:gap-3 sm:px-6";

export function Button(props: ButtonProps | LinkButtonProps | AnchorButtonProps) {
  const { children, variant = "secondary", icon, className, ...rest } = props;
  const content = (
    <>
      <span>{children}</span>
      {icon ?? <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </>
  );

  if ("to" in props && props.to) {
    return (
      <Link className={cn(base, variants[variant], className)} onPointerMove={trackReflection} {...(rest as LinkButtonProps)} to={props.to}>
        {content}
      </Link>
    );
  }

  if ("href" in props && props.href) {
    return (
      <a className={cn(base, variants[variant], className)} onPointerMove={trackReflection} {...(rest as AnchorButtonProps)} href={props.href}>
        {content}
      </a>
    );
  }

  return (
    <button className={cn(base, variants[variant], className)} onPointerMove={trackReflection} {...(rest as ButtonProps)}>
      {content}
    </button>
  );
}
