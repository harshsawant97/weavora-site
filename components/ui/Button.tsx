import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
  type?: "button" | "submit";
  icon?: boolean;
  className?: string;
  disabled?: boolean;
};

export default function Button({
  href,
  children,
  variant = "primary",
  onClick,
  type = "button",
  icon = true,
  className = "",
  disabled = false,
}: ButtonProps) {
  const base =
    "group inline-flex items-center gap-2 font-sans text-sm tracking-wide uppercase px-7 py-3.5 transition-all duration-500 ease-organic focus-visible:outline-2 focus-visible:outline-offset-4";

  const variants: Record<string, string> = {
    primary:
      "bg-forest text-ivory hover:bg-charcoal disabled:opacity-50 disabled:pointer-events-none",
    secondary:
      "border border-forest/40 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
    ghost: "text-forest hover:opacity-70 px-0 py-0",
  };

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-500 ease-organic group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      )}
    </>
  );

  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {content}
    </button>
  );
}
