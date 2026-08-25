import { ReactNode } from "react";
import Link from "next/link";

type SecondaryButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
};

export function SecondaryButton({ children, href, onClick, className = "" }: SecondaryButtonProps) {
  if (href) {
    return (
      <Link href={href} onClick={onClick} className={`btn-secondary ${className}`}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={`btn-secondary ${className}`}>
      {children}
    </button>
  );
}
