import Hero from "../components/Hero.jsx";
import Highlights from "../components/Highlights.jsx";
import PlacesSection from "../components/PlacesSection.jsx";

export default function HomePage({ onViewAllPlaces, onOpenPlace }) {
  return (
    <>
      <Hero interval={5500} />
      <Highlights />
      <PlacesSection onViewAllPlaces={onViewAllPlaces} onOpenPlace={onOpenPlace} />
    </>
  );
}
