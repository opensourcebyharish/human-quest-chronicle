import beginningImage from "@/assets/chapter-beginning.jpg";
import civilizationImage from "@/assets/chapter-civilization.jpg";
import futureImage from "@/assets/chapter-future.jpg";

export const chapters = [
  {
    number: "01",
    title: "The Beginning",
    description: "Before cities and written memory, ingenuity became our first survival tool.",
    image: beginningImage,
    alt: "An early human shaping a stone tool beside fire and cave paintings",
  },
  {
    number: "02",
    title: "Civilization",
    description: "Agriculture, writing, and shared belief transformed settlements into societies.",
    image: civilizationImage,
    alt: "An ancient river civilization with carved writing and astronomical instruments",
  },
  {
    number: "03",
    title: "The Age of Discovery",
    description: "New instruments and restless minds redrew the boundaries of the known world.",
    image: civilizationImage,
    alt: "A brass armillary sphere overlooking an ancient city and river",
  },
  {
    number: "04",
    title: "Industrial Revolution",
    description: "Machines compressed distance, multiplied power, and remade everyday life.",
    image: futureImage,
    alt: "Historic industrial machinery illuminated in warm museum light",
  },
  {
    number: "05",
    title: "Digital Revolution",
    description: "Information became electric, then global, connecting billions of minds.",
    image: futureImage,
    alt: "A silicon wafer among instruments tracing humanity's technological progress",
  },
  {
    number: "06",
    title: "The Great Beyond",
    description: "For the first time, humanity stepped away from the world that made us.",
    image: futureImage,
    alt: "An astronaut looking toward Earth from a distant surface",
  },
  {
    number: "07",
    title: "The Future",
    description: "Intelligence, biology, and exploration converge at an unwritten frontier.",
    image: futureImage,
    alt: "Technology and space exploration displayed as a continuum",
  },
] as const;

export const milestones = [
  { era: "c. 2.6m BCE", title: "Early human technology", text: "Stone tools extend the reach of hand and mind." },
  { era: "c. 10,000 BCE", title: "Agriculture", text: "Communities begin cultivating land and settling in place." },
  { era: "c. 3,200 BCE", title: "Writing", text: "Knowledge moves beyond a single lifetime." },
  { era: "1543–1687", title: "Scientific Revolution", text: "Observation and experiment reveal a lawful universe." },
  { era: "c. 1760", title: "Industrial Revolution", text: "Mechanical power transforms production and society." },
  { era: "1940s onward", title: "Digital Revolution", text: "Machines learn to store, process, and share information." },
  { era: "1957 onward", title: "Space exploration", text: "Our instruments—and then our footprints—leave Earth." },
  { era: "21st century", title: "AI era", text: "Intelligence itself becomes a frontier of invention." },
] as const;