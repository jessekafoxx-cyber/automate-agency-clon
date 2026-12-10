import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]";

type AppPath = "/" | "/book";

export function CtaLink({
  to,
  children,
  className,
}: {
  to: AppPath;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link to={to} className={cn("btn-cta", base, className)}>
      {children}
    </Link>
  );
}

export function GhostLink({
  to,
  children,
  className,
}: {
  to: AppPath;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link to={to} className={cn("btn-ghost", base, className)}>
      {children}
    </Link>
  );
}

export function GhostAnchor({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a href={href} className={cn("btn-ghost", base, className)}>
      {children}
    </a>
  );
}
