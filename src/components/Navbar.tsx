import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "How I Work", href: "#how-i-work" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 lg:px-0">
        <Link href="#top" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-neutral-900 text-[11px] font-semibold uppercase tracking-[0.18em] text-white flex items-center justify-center">
            DL
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-neutral-900">
              {siteConfig.name}
            </span>
            <span className="text-xs text-neutral-500 line-clamp-1">
              Product Manager · AI Builder
            </span>
          </div>
        </Link>
        <div className="hidden items-center gap-6 text-sm text-neutral-600 sm:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-neutral-900"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:hidden">
          {/* Simple mobile anchor to projects as primary action */}
          <a
            href="#projects"
            className="rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-medium text-white"
          >
            View projects
          </a>
        </div>
      </nav>
    </header>
  );
};

