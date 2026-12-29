"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/logo.jpg";
import { pages, site } from "@/lib/site";

export function Header() {
  const path = usePathname();
  return (
    <header className="bg-white px-2 pt-3 pb-1 text-center">
      <Image src={logo} alt={`${site.name}, established 2019`} className="mx-auto h-auto w-33" />
      <nav className="flex flex-wrap justify-center gap-x-2.5 text-sm font-semibold sm:gap-x-8">
        {pages.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            aria-current={path === p.href ? "page" : undefined}
            className="flex min-h-11 items-center border-b-3 border-transparent aria-[current=page]:border-deep"
          >
            {p.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
