import { Ticket, Clock, Accessibility, Bath, CreditCard, Baby, Car, User, Check } from "lucide-react";

export default function InfoPanel({ place }) {
  const rows = [
    { icon: Ticket, label: "Precio", value: place.price === 0 ? "Gratis" : `S/ ${place.price}` },
    { icon: Clock, label: "Duración", value: place.durationLabel },
    { icon: Accessibility, label: "Accesibilidad", value: place.services.accessibility },
    { icon: Bath, label: "Baños", value: place.services.restrooms },
    { icon: CreditCard, label: "Pago con tarjeta", value: place.services.cardPayment },
    { icon: Baby, label: "Apto para niños", value: place.services.kidsFriendly },
    { icon: Car, label: "Taxi", value: place.services.taxi },
    { icon: User, label: "Guía disponible", value: place.services.guide },
  ];

  return (
    <div className="bg-white dark:bg-navydark/50 rounded-2xl shadow-soft p-5">
      <h3 className="font-serif font-semibold text-navy dark:text-cream text-lg mb-4">Antes de ir</h3>
      <ul className="flex flex-col divide-y divide-black/5 dark:divide-white/10">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <li key={row.label} className="flex items-center justify-between gap-3 py-2.5">
              <span className="flex items-center gap-2.5 text-sm text-graytext dark:text-cream/70">
                <Icon size={16} className="text-navy/60 dark:text-cream/50 shrink-0" aria-hidden="true" />
                {row.label}
              </span>
              {typeof row.value === "boolean" ? (
                row.value ? (
                  <Check size={16} className="text-andeangreen shrink-0" aria-label="Sí" />
                ) : (
                  <span className="text-graytext/50 text-sm">—</span>
                )
              ) : (
                <span className="text-sm font-semibold text-navy dark:text-cream shrink-0">{row.value}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
