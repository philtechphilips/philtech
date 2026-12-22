import { ADDRESS, FOOTER_COLUMNS } from "@/lib/content";
import { FooterToggle } from "./footer-toggle";
import { ArrowUp, ArrowUpRight } from "./ui/icons";
import { Logo } from "./ui/logo";

export function Footer() {
  return (
    <footer className="bg-ink p-3 sm:p-6">
      <div className="relative overflow-hidden rounded-[24px] border border-white/6 bg-linear-to-b from-[#262625] to-[#181817] sm:rounded-[32px]">
        <div className="px-6 pt-14 sm:px-[clamp(24px,6vw,84px)] sm:pt-20">
          <div className="flex items-start justify-between gap-8">
            <p className="max-w-[760px] text-[clamp(30px,3.6vw,52px)] leading-[1.12] font-light tracking-[-0.025em]">
              <span className="block text-white">Let’s build what’s next.</span>
              <span className="mt-1 block text-white/42">Thanks for scrolling. Your idea deserves to ship.</span>
            </p>

            {/* Hover: circle fills lime and the whole control lifts 6px */}
            <a
              href="#top"
              className="group hidden shrink-0 flex-col items-center gap-3 pt-1.5 transition-transform duration-[400ms] ease-expo hover:-translate-y-1.5 sm:flex"
            >
              <span className="grid size-14 place-items-center rounded-full border border-white/22 transition-colors duration-[400ms] ease-expo group-hover:border-transparent group-hover:bg-lime group-hover:text-ink-deep">
                <ArrowUp className="size-[18px]" />
              </span>
              <span className="text-[15px] leading-[18px] text-white/62 transition-colors group-hover:text-white/90">
                Back to top
              </span>
            </a>
          </div>

          <div className="mt-10">
            <FooterToggle />
          </div>

          <div className="mt-[72px] h-px bg-white/10" />

          <div className="mt-16 flex flex-col gap-12 lg:flex-row lg:justify-between">
            <div>
              <Logo className="text-[32.5px]" />
              <p className="mt-6 text-[15px] leading-[18px] text-white/80">
                © 2026 Philtech Software Solutions · Built in Lagos, for the world
              </p>
              <p className="mt-3 max-w-[480px] text-[15px] leading-[23.2px] text-white/62">
                Philtech Software Solutions is a business name registered with the Corporate Affairs Commission of
                Nigeria (BN 10038574).
              </p>
              <address className="mt-5 not-italic">
                <a
                  href={ADDRESS.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[15px] leading-[23.2px] text-white/78 transition-colors duration-300 hover:text-white"
                >
                  {ADDRESS.text}
                  <ArrowUpRight className="size-3.5 shrink-0 text-lime opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </a>
              </address>
            </div>

            <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:w-[580px] lg:grid-cols-[200px_200px_1fr] lg:gap-0">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading} className="flex flex-col gap-4">
                  <h2 className="text-[15px] leading-[18px] text-white/62">{col.heading}</h2>
                  <ul className="flex flex-col gap-4">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="group flex w-fit items-center gap-1.5 text-[15px] leading-[18px] text-white/78 transition-colors duration-300 hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight className="size-3.5 text-lime opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Giant wordmark, cut off by the bottom edge of the card */}
        <div aria-hidden className="mt-[72px] px-6 [container-type:inline-size] sm:px-[clamp(24px,6vw,84px)]">
          <div className="h-[0.62em] overflow-hidden text-[26.6cqw] leading-none">
            <span
              className="loop mt-[0.02em] block bg-linear-to-b from-white/16 to-white/1 bg-clip-text font-display font-extrabold tracking-[-0.05em] text-transparent [animation:wordmark_5s_ease-in-out_200ms_infinite_alternate]"
            >
              philtech
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
