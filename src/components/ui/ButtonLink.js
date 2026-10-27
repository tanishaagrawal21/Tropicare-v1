import Link from "next/link";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-deep",
  outline: "border border-brand/30 text-brand hover:border-brand hover:bg-brand-soft",
  light: "bg-white text-brand-deep hover:bg-brand-soft",
};

export default function ButtonLink({ href, variant = "primary", className = "", children }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
