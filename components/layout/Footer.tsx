import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-brand-orange text-black px-4 md:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <p className="text-sm">2026 &copy; {SITE.name}</p>

        <nav>
          <ul className="flex flex-col gap-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:underline"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className="text-sm hover:underline">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="https://videinfra.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm hover:underline"
        >
          Digital product development by Vide Infra
        </a>
      </div>
    </footer>
  );
}
