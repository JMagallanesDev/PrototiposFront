import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Video } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb.jsx";
import EventDetailBanner from "../components/EventDetailBanner.jsx";
import EventDetailHeader from "../components/EventDetailHeader.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import EventVideo from "../components/EventVideo.jsx";
import WeatherPanel from "../components/WeatherPanel.jsx";
import AssociatedPlace from "../components/AssociatedPlace.jsx";
import HowToGetThere from "../components/HowToGetThere.jsx";
import { buildGenericEventDetail } from "../data/eventDetail.js";

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function EventDetailPage({ event, onNavigateHome, onNavigateToAgenda, onOpenPlace }) {
  const detail = useMemo(() => buildGenericEventDetail(event), [event]);
  const [favorite, setFavorite] = useState(false);
  const [contentLang, setContentLang] = useState("ES");

  function handleShare() {
    const url = `https://yachayayacucho.pe/agenda/${detail.id}`;
    if (navigator.share) {
      navigator.share({ title: detail.title, url }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
  }

  return (
    <main className="relative bg-cream dark:bg-navydark min-h-screen overflow-hidden pt-24 sm:pt-28 pb-20 transition-colors duration-300">
      {/* Marca de agua andina en los bordes laterales */}
      <svg
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] dark:opacity-[0.04] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMinYMin slice"
      >
        <defs>
          <pattern id="event-detail-greca" width="50" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M0 25 L12.5 12.5 L25 25 L12.5 37.5 Z M25 25 L37.5 12.5 L50 25 L37.5 37.5 Z"
              fill="none"
              stroke="#1B2A4A"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100" height="800" fill="url(#event-detail-greca)" />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] dark:opacity-[0.04] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMaxYMin slice"
      >
        <rect width="100" height="800" fill="url(#event-detail-greca)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div variants={item} initial="hidden" animate="visible" className="mb-5">
          <Breadcrumb
            items={[
              { label: "Inicio", onClick: onNavigateHome },
              { label: "Agenda", onClick: onNavigateToAgenda },
              { label: detail.title },
            ]}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 lg:gap-10 items-start">
          {/* Columna principal */}
          <div className="flex flex-col gap-8 sm:gap-10 min-w-0">
            <motion.div variants={item} initial="hidden" animate="visible">
              <EventDetailBanner
                image={detail.image}
                title={detail.title}
                favorite={favorite}
                onToggleFavorite={() => setFavorite((v) => !v)}
                onShare={handleShare}
              />
            </motion.div>

            <motion.div variants={item} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
              <EventDetailHeader
                title={detail.title}
                category={detail.category}
                dateRangeLabel={detail.dateRangeLabel}
                contentLang={contentLang}
                onChangeContentLang={setContentLang}
              />
            </motion.div>

            <motion.div variants={item} initial="hidden" animate="visible" transition={{ delay: 0.15 }}>
              <SectionHeading icon={BookOpen} id="descripcion-heading">
                Descripción
              </SectionHeading>
              <div className="flex flex-col gap-4" aria-labelledby="descripcion-heading">
                {detail.description.map((p, i) => (
                  <p key={i} className="text-graytext dark:text-cream/70 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>

            <motion.div variants={item} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
              <SectionHeading icon={Video} id="video-heading">
                Video de la festividad
              </SectionHeading>
              <div aria-labelledby="video-heading">
                <EventVideo videoId={detail.videoId} title={detail.videoTitle} />
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <motion.aside
            variants={item}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="flex flex-col gap-6 lg:sticky lg:top-28"
          >
            <WeatherPanel weather={detail.weather} />
            <AssociatedPlace place={detail.associatedPlace} onOpenPlace={onOpenPlace} />
            <HowToGetThere mapImage={detail.mapImage} locationLabel={detail.locationLabel} coords={detail.coords} />
          </motion.aside>
        </div>
      </div>
    </main>
  );
}
