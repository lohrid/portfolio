import { siteConfig } from "@/data/siteConfig";

export const Footer = () => {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-0">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
        <p className="text-[11px]">
          Built with curiosity, product thinking, and a lot of prototyping.
        </p>
      </div>
    </footer>
  );
};

