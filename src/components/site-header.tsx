import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#journey", label: "Journey" },
  { href: "#timeline", label: "Timeline" },
  { href: "#future", label: "Future" },
  { href: "#sources", label: "Sources" },
] as const;

export function SiteHeader({ chapter = false }: { chapter?: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-foreground/15">
      <nav
        className="mx-auto grid h-20 max-w-screen-2xl grid-cols-[minmax(0,1fr)_auto] items-center px-5 sm:px-8 lg:px-12"
        aria-label="Primary navigation"
      >
        <a
          href={chapter ? "/" : "#top"}
          className="flex min-w-0 items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-full border border-highlight/70" aria-hidden="true">
            <span className="size-1 rounded-full bg-highlight" />
          </span>
          <span className="truncate">The Human Quest</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={chapter ? `/${link.href}` : link.href} className="nav-link story-link">
              {link.label}
            </a>
          ))}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="text-foreground hover:bg-foreground/10 md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </nav>

      {open && (
        <div className="border-t border-foreground/15 bg-background/95 px-5 py-5 backdrop-blur-md md:hidden">
          <div className="flex flex-col">
            {links.map((link) => (
              <a
                key={link.href}
                href={chapter ? `/${link.href}` : link.href}
                className="border-b border-border py-4 font-sans text-sm uppercase tracking-[0.16em] text-foreground last:border-0"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}