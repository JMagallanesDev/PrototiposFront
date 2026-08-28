import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Camera } from "lucide-react";
import Breadcrumb from "../components/Breadcrumb.jsx";
import Gallery from "../components/Gallery.jsx";
import PlaceHeader from "../components/PlaceHeader.jsx";
import Description from "../components/Description.jsx";
import BeforeAfter from "../components/BeforeAfter.jsx";
import Reviews from "../components/Reviews.jsx";
import InfoPanel from "../components/InfoPanel.jsx";
import Schedule from "../components/Schedule.jsx";
import HowToGetThere from "../components/HowToGetThere.jsx";
import { buildGenericDetail } from "../data/placeDetail.js";

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function PlaceDetailPage({ place, onNavigateHome, onNavigateToPlaces }) {
  const detail = useMemo(() => buildGenericDetail(place), [place]);
  const [favorite, setFavorite] = useState(false);
  const [contentLang, setContentLang] = useState("ES");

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
          <pattern id="detail-page-greca" width="50" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M0 25 L12.5 12.5 L25 25 L12.5 37.5 Z M25 25 L37.5 12.5 L50 25 L37.5 37.5 Z"
              fill="none"
              stroke="#1B2A4A"
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="100" height="800" fill="url(#detail-page-greca)" />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute right-0 top-0 h-full w-20 sm:w-28 opacity-[0.06] dark:opacity-[0.04] pointer-events-none"
        viewBox="0 0 100 800"
        preserveAspectRatio="xMaxYMin slice"
      >
        <rect width="100" height="800" fill="url(#detail-page-greca)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div variants={item} initial="hidden" animate="visible" className="mb-5">
          <Breadcrumb
            items={[
              { label: "Inicio", onClick: onNavigateHome },
              { label: "Lugares", onClick: onNavigateToPlaces },
              { label: detail.name },
            ]}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 lg:gap-10 items-start">
          {/* Columna principal */}
          <div className="flex flex-col gap-8 sm:gap-10 min-w-0">
            <motion.div variants={item} initial="hidden" animate="visible">
              <Gallery
                images={detail.images}
                name={detail.name}
                favorite={favorite}
                onToggleFavorite={() => setFavorite((v) => !v)}
              />
            </motion.div>

            <motion.div
              variants={item}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="flex flex-col gap-5"
            >
              <PlaceHeader place={detail} contentLang={contentLang} onChangeContentLang={setContentLang} />

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 bg-crimson text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-pill hoverable:brightness-110 active:scale-95 transition"
                >
                  <MapPin size={16} />
                  Check-in
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 border border-crimson text-crimson font-semibold text-sm px-6 py-3 rounded-xl hoverable:bg-crimson hoverable:text-white transition-colors"
                >
                  <Camera size={16} />
                  Subir foto
                </button>
              </div>
            </motion.div>

            <motion.div variants={item} initial="hidden" animate="visible" transition={{ delay: 0.15 }}>
              <Description paragraphs={detail.description} />
            </motion.div>

            <motion.div variants={item} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
              <BeforeAfter beforeImage={detail.beforeImage} afterImage={detail.afterImage} placeName={detail.name} />
            </motion.div>

            <motion.div variants={item} initial="hidden" animate="visible" transition={{ delay: 0.25 }}>
              <Reviews
                rating={detail.rating}
                reviewsCount={detail.reviewsCount}
                distribution={detail.ratingDistribution}
                reviews={detail.reviews}
              />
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
            <InfoPanel place={detail} />
            <Schedule schedule={detail.schedule} open={detail.open} />
            <HowToGetThere
              mapImage={detail.mapImage}
              locationLabel={detail.locationLabel}
              coords={detail.coords}
              shareUrl={`https://yachayayacucho.pe/lugares/${detail.id}`}
            />
          </motion.aside>
        </div>
      </div>
    </main>
  );
}
