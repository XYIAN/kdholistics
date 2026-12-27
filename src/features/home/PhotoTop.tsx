interface PhotoTopProps {
  title: string;
  /** Two cuts of the same photo, from src/content/images.ts: one for computers, one for phones. */
  photo: { wide: string; tall: string; alt: string };
}

/** The top of the home page: a large photo with the title at its foot, clear of the face. */
export default function PhotoTop({ title, photo }: PhotoTopProps) {
  return (
    <header className="photo-top">
      <picture>
        <source media="(min-width: 48rem)" srcSet={photo.wide} />
        <img src={photo.tall} alt={photo.alt} fetchPriority="high" />
      </picture>
      <div className="words">
        <h1>{title}</h1>
      </div>
    </header>
  );
}
