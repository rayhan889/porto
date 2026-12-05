"use client";

import { ArrowUp, FileText } from "lucide-react";
import Link from "next/link";
import { GithubIcon } from "../icon/GithubIcon";
import { LinkedinIcon } from "../icon/LinkedinIcon";

const socials: {
  name: string;
  url: string;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}[] = [
  {
    name: "Resume",
    url: "https://www.papermark.com/view/cmx8r4k4v0007lc08td0i6z95",
    icon: FileText,
  },
  {
    name: "GitHub",
    url: "https://github.com/rayhan889",
    icon: GithubIcon,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/rayhan-atmadja/",
    icon: LinkedinIcon,
  },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-accent mt-16 sm:mt-24">
      <div className="max-w-6xl w-full mx-auto px-4 py-8 sm:py-12">
        <div className="flex flex-col gap-8 sm:gap-6">
          <div className="flex items-center gap-3 w-full justify-center md:justify-start">
            {socials.map((social, i) => (
              <div key={i} className="flex items-center gap-3">
                <Link
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`social${social.name}`}
                >
                  {social.icon && (
                    <social.icon
                      width={16}
                      height={16}
                      className={`inline-block mr-1.5 shrink-0 transition-[filter,opacity] duration-200 hover:opacity-100 hover:grayscale-0 ${social.name.toLocaleLowerCase().includes("github") ? "invert" : "grayscale"}`}
                    />
                  )}
                </Link>
                {i < socials.length - 1 && <div className="circle-divider" />}
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
            <p className="tracking-tight text-sm sm:text-base text-balance max-w-sm mx-auto sm:mx-0">
              Focused on scalability, clean architecture, and developer
              experience
            </p>
            <Link
              href="https://www.instagram.com/rynrama_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow me on Instagram"
              className="text-xl sm:text-2xl font-semibold order-first sm:order-last border-b border-transparent hover:border-current transition-colors duration-300"
            >
              @rynrama_
            </Link>
          </div>
          <hr className="border-accent/40 sm:hidden" />
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-xs sm:text-sm text-muted-foreground">
              &copy;{" "}
              <span className="font-mono">{new Date().getFullYear()}</span>{" "}
              Rayhan Atmadja. Last updated 4 December 2026
            </p>

            <button
              onClick={scrollToTop}
              className="group text-sm gap-1.5 cursor-pointer flex items-center justify-center sm:justify-start text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Scroll to top
              <ArrowUp
                size={14}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
