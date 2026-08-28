import { motion, useInView } from "framer-motion";
import { Fragment, useRef } from "react";
import { MapPin, Calendar, Users, Map } from "lucide-react";
import useCountUp from "../hooks/useCountUp.js";

const DEFAULT_STATS = [
  { icon: MapPin, value: 120, suffix: "+", label: "Lugares", tint: "bg-crimson/10", text: "text-crimson", bar: "bg-crimson" },
  { icon: Calendar, value: 50, suffix: "+", label: "Eventos", tint: "bg-gold/15", text: "text-gold", bar: "bg-gold" },
  { icon: Users, value: 15, suffix: "K+", label: "Usuarios", tint: "bg-navy/10", text: "text-navy", bar: "bg-navy" },
  { icon: Map, value: 8, suffix: "", label: "Rutas", tint: "bg-andeangreen/10", text: "text-andeangreen", bar: "bg-andeangreen" },
];

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function Stat({ stat, inView }) {
  const Icon = stat.icon;
  const count = useCountUp(stat.value, { start: inView });

  return (
    <motion.div variants={item} className="flex-1 flex items-center gap-4 px-2">
      <div className={`shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center ${stat.tint}`}>
        <Icon size={22} className={stat.text} aria-hidden="true" />
      </div>
      <div>
        <div className={`font-serif font-bold leading-none text-[clamp(1.5rem,4vw,2.25rem)] ${stat.text}`}>
          {count}
          {stat.suffix}
        </div>
        <div className="text-xs sm:text-sm text-graytext font-medium mt-1.5">{stat.label}</div>
        <div className={`w-6 h-[3px] rounded-full mt-1.5 ${stat.bar}`} />
      </div>
    </motion.div>
  );
}

export default function StatsBar({ stats = DEFAULT_STATS }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="bg-white rounded-2xl shadow-soft px-6 sm:px-8 py-6 sm:py-7 grid grid-cols-2 lg:flex lg:items-center gap-y-6"
    >
      {stats.map((stat, i) => (
        <Fragment key={stat.label}>
          <Stat stat={stat} inView={inView} />
          {i < stats.length - 1 && (
            <div className="hidden lg:block w-px bg-black/10 mx-4 self-stretch" aria-hidden="true" />
          )}
        </Fragment>
      ))}
    </motion.div>
  );
}
