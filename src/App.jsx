import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import PlacesPage from "./pages/PlacesPage.jsx";
import PlaceDetailPage from "./pages/PlaceDetailPage.jsx";
import AgendaPage from "./pages/AgendaPage.jsx";
import EventDetailPage from "./pages/EventDetailPage.jsx";

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  function navigate(nextPage) {
    setPage(nextPage);
    window.scrollTo(0, 0);
  }

  function openPlace(place) {
    setSelectedPlace(place);
    navigate("detalle");
  }

  function openEvent(event) {
    setSelectedEvent(event);
    navigate("evento-detalle");
  }

  // The parent section link stays highlighted while viewing a detail page.
  const navActive =
    page === "detalle" ? "lugares" : page === "evento-detalle" ? "agenda" : page;

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-cream">
        <Navbar
          active={navActive}
          onNavigate={navigate}
          tagline={page !== "home" ? "Patrimonio que nos conecta" : undefined}
        />
        {page === "home" && (
          <HomePage onViewAllPlaces={() => navigate("lugares")} onOpenPlace={openPlace} />
        )}
        {page === "lugares" && <PlacesPage onOpenPlace={openPlace} />}
        {page === "agenda" && <AgendaPage onOpenEvent={openEvent} />}
        {page === "detalle" && (
          <PlaceDetailPage
            place={selectedPlace}
            onNavigateHome={() => navigate("home")}
            onNavigateToPlaces={() => navigate("lugares")}
          />
        )}
        {page === "evento-detalle" && (
          <EventDetailPage
            event={selectedEvent}
            onNavigateHome={() => navigate("home")}
            onNavigateToAgenda={() => navigate("agenda")}
            onOpenPlace={openPlace}
          />
        )}
        <Footer />
      </div>
    </ThemeProvider>
  );
}
