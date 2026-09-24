export function MigrationMap() {
  return (
    <figure className="migration-map" aria-labelledby="migration-caption">
      <svg viewBox="0 0 1200 560" role="img" aria-label="Abstract world map suggesting movement across connected environments">
        <path className="map-land" d="M66 169c53-75 142-97 233-75 37 9 52 38 91 40 34 1 75-19 105 5 25 20 9 51-16 65-30 16-64 22-88 46-32 33-22 88-45 124-29 45-90 60-136 35-48-26-50-78-79-116-27-36-95-65-65-124Zm459-46c45-48 115-53 172-32 38 14 69 41 108 52 55 16 119 5 165 41 44 34 31 73-8 99-42 28-96 30-136 63-34 28-44 81-88 96-57 20-97-32-115-77-17-43-28-83-68-112-41-31-80-81-30-130Zm501 240c36-24 91-17 114 21 22 37-8 76-47 81-43 5-92-19-88-64 1-16 8-29 21-38Z" />
        <path className="map-route route-one" d="M270 285C410 170 514 176 632 252S828 318 949 238" />
        <path className="map-route route-two" d="M635 255c47 79 85 147 158 184" />
        <circle className="map-origin" cx="270" cy="285" r="7" />
        <circle className="map-point" cx="632" cy="252" r="5" />
        <circle className="map-point" cx="949" cy="238" r="5" />
        <circle className="map-point" cx="793" cy="439" r="5" />
      </svg>
      <figcaption id="migration-caption" className="mt-5 max-w-2xl text-sm leading-6 text-muted-foreground">
        A conceptual visualization of movement, not a reconstruction of exact routes. Archaeological and genetic evidence continues to refine this complex story.
      </figcaption>
    </figure>
  );
}