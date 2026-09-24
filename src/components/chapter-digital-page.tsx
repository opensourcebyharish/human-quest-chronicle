import { type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Globe,
  Monitor,
  Network,
  Smartphone,
  Cpu,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import digitalHero from "@/assets/chapter-future.jpg";

import computationImage from "@/assets/digital-computation.jpg";
import informationImage from "@/assets/digital-information.jpg";
import internetImage from "@/assets/digital-internet.jpg";
import webImage from "@/assets/digital-web.jpg";
import mobileImage from "@/assets/digital-mobile.jpg";
import aiImage from "@/assets/digital-ai.jpg";
import connectedWorldImage from "@/assets/digital-connected-world.jpg";

import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { digitalContent } from "@/content/digital";
import { useCinematicMotion } from "@/hooks/use-cinematic-motion";

export function ChapterDigitalPage() {
  useCinematicMotion();

  const sections = digitalContent.sections;

  return (
    <main className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative flex min-h-screen items-end overflow-hidden">
        <img
          src={digitalHero}
          alt="Abstract landscape representing the transition into the digital age"
          width={1600}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover"
          data-parallax="hero"
        />

        <div className="cinematic-overlay absolute inset-0" />

        <SiteHeader chapter />

        <div
          className="relative z-10 mx-auto w-full max-w-screen-2xl px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24"
          data-reveal="up"
        >
          <p className="section-label text-highlight">
            Chapter {digitalContent.chapterNumber}
          </p>

          <h1 className="mt-5 max-w-6xl font-display text-6xl leading-[0.9] sm:text-8xl lg:text-[8.5rem]">
            {digitalContent.title}
          </h1>

          <p className="mt-8 max-w-2xl font-display text-2xl text-foreground/80 sm:text-3xl">
            {digitalContent.subtitle}
          </p>

          <div className="mt-12 flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-foreground/60">
            <ArrowDown className="h-4 w-4 animate-bounce" />
            Scroll to explore
          </div>
        </div>
      </section>

      {/* COMPUTATION */}
      <EditorialSection
        eyebrow={sections[0].eyebrow}
        title={sections[0].title}
        body={sections[0].body}
        points={sections[0].points}
        image={computationImage}
        imageAlt="Computer technology representing the development of computation"
        icon={<Cpu className="h-6 w-6" />}
      />

      {/* INFORMATION */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
            <div data-reveal="left">
              <p className="section-label text-highlight">
                {sections[1].eyebrow}
              </p>

              <div className="mt-8 font-display text-[7rem] leading-none text-foreground/5 sm:text-[11rem]">
                01
              </div>
            </div>

            <div data-reveal="right">
              <h2 className="font-display text-4xl leading-tight sm:text-6xl">
                {sections[1].title}
              </h2>

              <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[1].body}
              </p>

              <div className="mt-12 overflow-hidden border border-border/60">
                <img
                  src={informationImage}
                  alt="Digital information represented through computers and data"
                  width={1600}
                  height={1000}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>

              <div className="mt-8 grid gap-px overflow-hidden border border-border/60 bg-border/60 sm:grid-cols-3">
                {["TEXT", "IMAGE", "SOUND"].map((item, index) => (
                  <div
                    key={item}
                    className="bg-background p-6 transition-colors duration-500 hover:bg-card sm:p-8"
                  >
                    <span className="text-xs text-muted-foreground">
                      0{index + 1}
                    </span>

                    <p className="mt-5 font-display text-2xl">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERNET */}
      <EditorialSection
        eyebrow={sections[2].eyebrow}
        title={sections[2].title}
        body={sections[2].body}
        image={internetImage}
        imageAlt="Global computer network representing the internet"
        icon={<Network className="h-6 w-6" />}
        reverse
      />

      {/* WEB */}
      <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]" data-reveal="up">
          <div>
            <div className="flex items-center gap-3 text-highlight">
              <Globe className="h-6 w-6" />
              <p className="section-label">{sections[3].eyebrow}</p>
            </div>

            <h2 className="mt-6 font-display text-4xl leading-tight sm:text-6xl">
              {sections[3].title}
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-foreground/65 sm:text-xl">
              {sections[3].body}
            </p>

            <div className="mt-12 overflow-hidden border border-border/60">
              <img
                src={webImage}
                alt="World Wide Web concept showing interconnected digital information"
                width={1600}
                height={1000}
                className="aspect-[16/9] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>

            <div className="mt-8 border border-border/60 p-8 sm:p-12">
              <div className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-highlight" />
                <div className="h-px flex-1 bg-border" />
                <div className="h-3 w-3 rounded-full bg-highlight" />
              </div>

              <div className="mt-8 flex justify-between text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <span>Information</span>
                <span>Connection</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOBILE COMPUTING */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div data-reveal="left">
              <p className="section-label text-highlight">
                {sections[4].eyebrow}
              </p>

              <Smartphone className="mt-8 h-10 w-10 text-highlight" />

              <h2 className="mt-8 font-display text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
                {sections[4].title}
              </h2>

              <p className="mt-10 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[4].body}
              </p>
            </div>

            <div
              className="relative overflow-hidden"
              data-reveal="right"
            >
              <img
                src={mobileImage}
                alt="Mobile computing technology in everyday life"
                width={1600}
                height={1000}
                className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* AI */}
      <EditorialSection
        eyebrow={sections[5].eyebrow}
        title={sections[5].title}
        body={sections[5].body}
        image={aiImage}
        imageAlt="Artificial intelligence and machine learning technology"
        icon={<BrainCircuit className="h-6 w-6" />}
      />

      {/* CONNECTED WORLD */}
      <section className="border-y border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div data-reveal="left">
              <p className="section-label text-highlight">
                {sections[6].eyebrow}
              </p>

              <Monitor className="mt-8 h-10 w-10 text-highlight" />

              <div className="mt-10 overflow-hidden border border-border/60">
                <img
                  src={connectedWorldImage}
                  alt="Connected digital world representing global communication"
                  width={1600}
                  height={1000}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </div>

            <div data-reveal="right">
              <h2 className="font-display text-5xl leading-tight sm:text-7xl">
                {sections[6].title}
              </h2>

              <p className="mt-8 max-w-3xl text-lg leading-8 text-foreground/65 sm:text-xl">
                {sections[6].body}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="border-b border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div data-reveal="up">
            <p className="section-label text-highlight">
              Digital Timeline
            </p>

            <h2 className="mt-6 max-w-4xl font-display text-5xl sm:text-7xl">
              Information became a new medium.
            </h2>
          </div>

          <div className="mt-20 border-l border-border/70">
            {[
              [
                "Computation",
                "Machines increasingly automated calculation and information processing.",
              ],
              [
                "Digital Information",
                "Different forms of information could be represented and processed digitally.",
              ],
              [
                "The Internet",
                "Computer networks allowed information to travel between distant systems.",
              ],
              [
                "The Web",
                "Hyperlinked information became accessible through browsers.",
              ],
              [
                "Mobile Computing",
                "Powerful computers became part of everyday portable devices.",
              ],
              [
                "Artificial Intelligence",
                "Machine learning enabled systems to identify patterns in data.",
              ],
              [
                "Connected Planet",
                "Digital networks transformed communication, work, learning, and creation.",
              ],
            ].map(([title, text], index) => (
              <div
                key={title}
                className="relative border-b border-border/40 py-10 pl-8 last:border-b-0 sm:pl-12"
                data-reveal="right"
              >
                <span className="absolute -left-[5px] top-12 h-2 w-2 rounded-full bg-highlight" />

                <p className="section-label text-muted-foreground">
                  0{index + 1}
                </p>

                <h3 className="mt-3 font-display text-3xl sm:text-4xl">
                  {title}
                </h3>

                <p className="mt-4 max-w-2xl text-foreground/60">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="mx-auto max-w-screen-2xl px-5 py-32 text-center sm:px-8 lg:px-12 lg:py-48">
        <div data-reveal="cinematic">
          <p className="section-label text-highlight">
            {digitalContent.reflection.eyebrow}
          </p>

          <h2 className="mx-auto mt-8 max-w-5xl font-display text-5xl leading-tight sm:text-7xl lg:text-8xl">
            {digitalContent.reflection.question}
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-foreground/55">
            The digital revolution changed not only how humans communicate,
            but how information itself could be created, copied, searched,
            transformed, and shared.
          </p>
        </div>
      </section>

      {/* NEXT CHAPTER */}
      <section className="border-t border-border/50">
        <div className="mx-auto max-w-screen-2xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div
            className="flex flex-col justify-between gap-10 sm:flex-row sm:items-end"
            data-reveal="up"
          >
            <div>
              <p className="section-label text-highlight">
                Chapter {digitalContent.nextChapter.number}
              </p>

              <h2 className="mt-5 max-w-3xl font-display text-5xl sm:text-7xl">
                {digitalContent.nextChapter.title}
              </h2>
            </div>

            <Button
              variant="museumOutline"
              size="xl"
              className="cinematic-button w-fit"
              asChild
            >
              <Link to="/journey/beyond">
                {digitalContent.nextChapter.label}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/40 px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-screen-2xl flex-col justify-between gap-4 text-xs uppercase tracking-[0.18em] text-muted-foreground sm:flex-row">
          <span>The Human Quest</span>
          <span>Chapter 05 · The Digital Revolution</span>
        </div>
      </footer>
    </main>
  );
}

type EditorialSectionProps = {
  eyebrow: string;
  title: string;
  body: string;
  points?: readonly string[];
  image: string;
  imageAlt: string;
  icon?: ReactNode;
  reverse?: boolean;
};

function EditorialSection({
  eyebrow,
  title,
  body,
  points,
  image,
  imageAlt,
  icon,
  reverse = false,
}: EditorialSectionProps) {
  const imageStyle = {
    "--image-position": reverse ? "right center" : "center center",
  } as CSSProperties;

  return (
    <section className="mx-auto max-w-screen-2xl px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div
        className={`grid items-center gap-14 lg:grid-cols-2 lg:gap-24 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div
          className="relative overflow-hidden"
          data-reveal={reverse ? "right" : "left"}
        >
          <img
            src={image}
            alt={imageAlt}
            width={1400}
            height={1000}
            className="aspect-[4/3] w-full object-cover transition-transform duration-1000 hover:scale-105"
            style={{
              objectPosition: "var(--image-position)",
              ...imageStyle,
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
        </div>

        <div data-reveal={reverse ? "left" : "right"}>
          <div className="flex items-center gap-3 text-highlight">
            {icon}
            <p className="section-label">{eyebrow}</p>
          </div>

          <h2 className="mt-6 font-display text-4xl leading-tight sm:text-6xl">
            {title}
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-foreground/65 sm:text-xl">
            {body}
          </p>

          {points && points.length > 0 && (
            <ul className="mt-10 space-y-4 border-l border-border/70 pl-6">
              {points.map((point) => (
                <li
                  key={point}
                  className="text-sm uppercase tracking-[0.12em] text-foreground/60"
                >
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}