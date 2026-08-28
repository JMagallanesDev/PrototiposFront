import { BookOpen } from "lucide-react";

export default function Description({ paragraphs }) {
  return (
    <section aria-labelledby="descripcion-heading">
      <h2
        id="descripcion-heading"
        className="flex items-center gap-2.5 font-serif font-semibold text-navy dark:text-cream text-xl sm:text-2xl mb-4"
      >
        <BookOpen size={20} className="text-crimson" aria-hidden="true" />
        Descripción e historia
      </h2>
      <div className="flex flex-col gap-4">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-graytext dark:text-cream/70 leading-relaxed">
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}
