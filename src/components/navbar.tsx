"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-4">
      <nav className="mx-auto flex max-w-[1180px] items-center justify-between rounded-2xl border border-white/8 bg-[#080a0a]/80 px-4 py-3 shadow-2xl shadow-black/10 backdrop-blur-xl sm:px-5">
        <a
          href="#home"
          className="group flex items-center gap-2.5"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#8bf8d2]/25 bg-[#8bf8d2]/8 font-mono text-[10px] font-semibold text-[#8bf8d2] transition-colors group-hover:bg-[#8bf8d2]/14">
            KD
          </span>
          <span className="text-sm font-medium tracking-tight text-zinc-300">
            Khushal Dangar
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              className="rounded-lg px-3 py-2 text-xs text-zinc-500 transition-colors hover:bg-white/4 hover:text-zinc-200"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
          <a className="button-primary ml-2 !min-h-9 !px-3" href="#contact">
            Let&apos;s connect
          </a>
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 text-zinc-300 md:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X size={17} /> : <Menu size={17} />}
        </button>

        {isOpen && (
          <div className="absolute inset-x-0 top-[4.1rem] rounded-2xl border border-white/8 bg-[#0b0d0e] p-2 shadow-2xl md:hidden">
            {navigation.map((item) => (
              <a
                key={item.href}
                className="block rounded-xl px-4 py-3 text-sm text-zinc-400 transition-colors hover:bg-white/4 hover:text-white"
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="button-primary mt-2 w-full"
              href="#contact"
              onClick={() => setIsOpen(false)}
            >
              Let&apos;s connect
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
