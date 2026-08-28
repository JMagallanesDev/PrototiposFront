/** Block title used across the event-detail page: a gold accent bar + icon + text. */
export default function SectionHeading({ icon: Icon, children, id }) {
  return (
    <h2
      id={id}
      className="flex items-center gap-3 font-serif font-semibold text-navy dark:text-cream text-xl sm:text-2xl mb-4"
    >
      <span className="w-1 self-stretch rounded-full bg-gold shrink-0" aria-hidden="true" />
      {Icon && <Icon size={20} className="text-gold shrink-0" aria-hidden="true" />}
      {children}
    </h2>
  );
}
