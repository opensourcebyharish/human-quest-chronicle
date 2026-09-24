import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroImage from "@/assets/human-quest-hero.jpg";
import futureImage from "@/assets/chapter-future.jpg";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { chapters, milestones } from "@/content/home";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

export function HomePage() {
  useCinematicMotion();

  return (
    <main id="top" className="overflow-clip bg-background text-foreground">
      {/* HERO */}
      <section
        className="relative min-h-[720px] overflow-hidden lg:min-h-screen"
        aria-labelledby="hero-title"
      >
        <img
          data-parallax="hero"
          src={heroImage}
          alt="Humanity's journey from fire and civilization to industry and space"
          width={1920}
          height={1088}
          className="hero-background absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="cinematic-overlay absolute inset-0" />

        <SiteHeader />

        <div className="relative z-10 mx-auto flex min-h-[720px] max-w-screen-2xl flex-col justify-end px-5 pb-14 pt-32 sm:px-8 lg:min-h-screen lg:px-12 lg:pb-16">
          <p className="hero-enter hero-kicker mb-5 font-sans text-xs uppercase tracking-[0.24em] text-highlight sm:text-sm">
            A journey through the human story
          </p>

          <h1
            id="hero-title"
            className="hero-enter hero-title max-w-6xl font-display text-6xl leading-[0.88] sm:text-8xl lg:text-[9rem]"
          >
            THE HUMAN
            <br />
            QUEST
          </h1>

          <div className="hero-enter hero-details mt-8 grid gap-8 border-t border-foreground/20 pt-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end lg:mt-10">
            <p className="max-w-xl font-display text-2xl leading-snug text-foreground/85 sm:text-3xl">
              From the first spark of curiosity to the edge of the cosmos.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                variant="museum"
                size="xl"
                className="cinematic-button"
                asChild
              >
                <Link to="/journey/beginning">
                  Begin the journey <ArrowDown />
                </Link>
              </Button>

              <Button
                variant="museumOutline"
                size="xl"
                className="cinematic-button"
                asChild
              >
                <a href="#timeline">Explore the timeline</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        className="section-space mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
        aria-labelledby="introduction-title"
      >
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <p className="section-label" data-reveal="left">
            Prologue / The question
          </p>

          <div data-reveal="right">
            <h2
              id="introduction-title"
              className="font-display text-4xl leading-tight sm:text-6xl lg:text-7xl"
            >
              Humanity has always looked beyond what it already knows.
            </h2>

            <div className="mt-10 grid gap-7 border-l border-highlight/60 pl-6 text-base leading-8 text-muted-foreground sm:pl-10 lg:grid-cols-2">
              <p>
                We learned to use fire, shape tools, cultivate land, and build
                civilizations. We found patterns in the sky and laws hidden in
                nature.
              </p>

              <p>
                We made engines, computers, and networks. Then we left Earth to
                see our world from beyond it.
              </p>
            </div>

            <p className="mt-14 font-display text-3xl italic text-highlight sm:text-5xl">
              Our story is a story of questions.
            </p>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section
        id="journey"
        className="scroll-mt-0 border-y border-border bg-surface"
        aria-labelledby="journey-title"
      >
        <div className="section-space mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-12">
          <div className="mb-14 grid gap-7 lg:grid-cols-2 lg:items-end">
            <div data-reveal="left">
              <p className="section-label">The journey / Seven chapters</p>

              <h2
                id="journey-title"
                className="mt-5 font-display text-5xl sm:text-7xl"
              >
                A story still being written.
              </h2>
            </div>

            <p
              className="max-w-xl text-base leading-8 text-muted-foreground lg:justify-self-end"
              data-reveal="right"
            >
              Follow the turning points that changed not only how humanity
              lived, but how we understood our place in existence.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {chapters.map((chapter) => (
              <article
                key={chapter.number}
                data-reveal="up"
                style={
                  {
                    "--reveal-delay": `${
                      Math.min(Number(chapter.number) - 1, 4) * 55
                    }ms`,
                  } as React.CSSProperties
                }
                className="chapter-row group grid gap-6 py-8 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:items-center lg:grid-cols-[5rem_minmax(0,1fr)_20rem_auto]"
              >
                <span className="chapter-number font-sans text-xs tracking-[0.18em] text-highlight">
                  {chapter.number}
                </span>

                <div className="chapter-copy min-w-0">
                  <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl">
                    {chapter.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground lg:hidden">
                    {chapter.description}
                  </p>
                </div>

                <div className="chapter-image relative hidden aspect-[5/3] overflow-hidden lg:block">
                  <img
                    src={chapter.image}
                    alt={chapter.alt}
                    width={1200}
                    height={912}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>

                {chapter.number === "01" ? (
                  <Link
                    to="/journey/beginning"
                    className="explore-link"
                    aria-label={`Explore ${chapter.title}`}
                  >
                    <span className="hidden lg:inline">Explore</span>
                    <ArrowRight />
                  </Link>
                ) : chapter.number === "02" ? (
                  <Link
                    to="/journey/civilization"
                    className="explore-link"
                    aria-label={`Explore ${chapter.title}`}
                  >
                    <span className="hidden lg:inline">Explore</span>
                    <ArrowRight />
                  </Link>
                ) : chapter.number === "03" ? (
                  <Link
                    to="/journey/discovery"
                    className="explore-link"
                    aria-label={`Explore ${chapter.title}`}
                  >
                    <span className="hidden lg:inline">Explore</span>
                    <ArrowRight />
                  </Link>
                ) : chapter.number === "04" ? (
                  <Link
                    to="/journey/industrial"
                    className="explore-link"
                    aria-label={`Explore ${chapter.title}`}
                  >
                    <span className="hidden lg:inline">Explore</span>
                    <ArrowRight />
                  </Link>
                ) : chapter.number === "05" ? (
                  <Link
                    to="/journey/digital"
                    className="explore-link"
                    aria-label={`Explore ${chapter.title}`}
                  >
                    <span className="hidden lg:inline">Explore</span>
                    <ArrowRight />
                  </Link>
                ) : chapter.number === "06" ? (
                  <Link
                    to="/journey/beyond"
                    className="explore-link"
                    aria-label={`Explore ${chapter.title}`}
                  >
                    <span className="hidden lg:inline">Explore</span>
                    <ArrowRight />
                  </Link>
                ) : (
                  <Link
                    to="/journey/future"
                    className="explore-link"
                    aria-label={`Explore ${chapter.title}`}
                  >
                    <span className="hidden lg:inline">Explore</span>
                    <ArrowRight />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section
        id="timeline"
        className="section-space scroll-mt-0"
        aria-labelledby="timeline-title"
      >
        <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
            <div
              className="lg:sticky lg:top-28 lg:self-start"
              data-reveal="left"
            >
              <p className="section-label">Featured timeline</p>

              <h2
                id="timeline-title"
                className="mt-5 font-display text-5xl sm:text-7xl"
              >
                Moments that moved us forward.
              </h2>

              <p className="mt-7 max-w-md leading-7 text-muted-foreground">
                A selection of thresholds across millions of years. The
                complete interactive timeline is coming in a future chapter.
              </p>
            </div>

            <ol className="timeline-list relative" data-reveal="line">
              {milestones.map((milestone, index) => (
                <li
                  key={milestone.title}
                  data-reveal="right"
                  style={
                    {
                      "--reveal-delay": `${Math.min(index, 5) * 60}ms`,
                    } as React.CSSProperties
                  }
                  className="timeline-item group relative grid gap-3 border-b border-border py-8 pl-7 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8 sm:py-10 sm:pl-10"
                >
                  <span className="timeline-point absolute -left-[4px] top-10 size-[9px] rounded-full border border-highlight bg-background" />

                  <time className="font-sans text-xs uppercase tracking-[0.15em] text-highlight">
                    {milestone.era}
                  </time>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl">
                      <span className="mr-3 text-muted-foreground/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {milestone.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {milestone.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FUTURE */}
      <section
        id="future"
        className="relative min-h-[680px] overflow-hidden scroll-mt-0"
        aria-labelledby="future-title"
      >
        <img
          data-parallax="closing"
          src={futureImage}
          alt="Industrial machinery, computing technology, and an astronaut facing Earth"
          width={1200}
          height={912}
          loading="lazy"
          className="closing-background absolute inset-0 h-full w-full object-cover"
        />

        <div className="closing-overlay absolute inset-0" />

        <div
          className="relative z-10 mx-auto flex min-h-[680px] max-w-screen-2xl flex-col justify-end px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
          data-reveal="cinematic"
        >
          <p className="section-label text-highlight">
            Epilogue / The frontier
          </p>

          <h2
            id="future-title"
            className="mt-5 max-w-5xl font-display text-6xl leading-[0.95] sm:text-8xl lg:text-[8rem]"
          >
            THE QUEST CONTINUES
          </h2>

          <div className="mt-8 grid gap-8 border-t border-foreground/20 pt-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <p className="max-w-2xl text-base leading-7 text-foreground/80 sm:text-lg">
              We began by looking at the world around us. Then we learned to
              look beyond it. Now we are beginning to look beyond our planet.
            </p>

            <Button
              variant="museum"
              size="xl"
              className="cinematic-button"
              asChild
            >
              <Link to="/journey/beginning">
                Continue the journey <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="sources"
        className="scroll-mt-0 border-t border-border bg-surface px-5 py-14 sm:px-8 lg:px-12"
      >
        <div className="mx-auto grid max-w-screen-2xl gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="font-display text-3xl">The Human Quest</p>

            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              An educational journey through the ideas, discoveries, and
              questions that shaped humanity.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-4"
            >
              {[
                ["Journey", "#journey"],
                ["Timeline", "#timeline"],
                ["Future", "#future"],
                ["Sources", "#sources"],
              ].map(([label, href]) => (
                <a key={href} href={href} className="nav-link">
                  {label}
                </a>
              ))}
            </nav>

            <div>
              <p className="section-label">Editorial standard</p>

              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Historical and scientific information will be supported by
                reliable academic, institutional, and primary sources.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 flex max-w-screen-2xl flex-col gap-3 border-t border-border pt-6 font-sans text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 The Human Quest</p>
          <p>History · Science · Technology · Tomorrow</p>
        </div>
      </footer>
    </main>
  );
}