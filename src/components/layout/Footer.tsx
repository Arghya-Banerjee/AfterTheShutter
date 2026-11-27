import Link from "next/link";
import { Instagram, Mail, Camera } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <Camera size={20} className="text-primary" />
              <span className="font-heading text-lg font-semibold text-text-primary">
                After the Shutter
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-secondary">
              Capturing the world one frame at a time. Nature, landscapes, and
              the stories they tell.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-muted">
              Explore
            </h3>
            <nav className="mt-4 flex flex-col gap-2">
              <Link
                href="/portfolio"
                className="text-sm text-text-secondary transition-colors hover:text-primary"
              >
                Portfolio
              </Link>
              <Link
                href="/blog"
                className="text-sm text-text-secondary transition-colors hover:text-primary"
              >
                Blog
              </Link>
              <Link
                href="/about"
                className="text-sm text-text-secondary transition-colors hover:text-primary"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-sm text-text-secondary transition-colors hover:text-primary"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-muted">
              Connect
            </h3>
            <div className="mt-4 flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border p-2.5 text-text-secondary transition-all hover:border-primary hover:text-primary"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="mailto:hello@aftertheshutter.com"
                className="rounded-full border border-border p-2.5 text-text-secondary transition-all hover:border-primary hover:text-primary"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-border pt-6">
          <p className="text-center text-xs text-text-muted">
            &copy; {currentYear} After the Shutter. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
