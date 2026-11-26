import Hero from "@/components/Hero";
import RestaurantStory from "@/components/RestaurantStory";
import SignatureDishes from "@/components/SignatureDishes";
import PrivateDining from "@/components/PrivateDining";
import ReservationForm from "@/components/ReservationForm";
import LocationSection from "@/components/LocationSection";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* Editorial Hero Section */}
      <Hero />

      {/* Curator's Manifesto & The Philosophy of Stillness */}
      <RestaurantStory />

      {/* The Signature Creations Grid (Gastronomic Triptych) */}
      <SignatureDishes />

      {/* Private Haveli & Balcony Experience (The Sovereign Chambers) */}
      <PrivateDining />

      {/* Curated Booking Monolith & Atelier Protocol */}
      <ReservationForm />

      {/* Sanctuary Coordinates & Cartography */}
      <LocationSection />
    </div>
  );
}
