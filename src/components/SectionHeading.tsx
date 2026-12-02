interface Props {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ id, eyebrow, title, intro, align = 'left' }: Props) {
  return (
    <div className={`section-heading align-${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  );
}
