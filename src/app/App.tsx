import { useState } from "react";
import { FlightDashboard } from "./components/FlightDashboard";
import { FlightDetails } from "./components/FlightDetails";
import { BottomNavigation } from "./components/BottomNavigation";

interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  status: "on-time" | "delayed" | "boarding" | "departed" | "arrived";
  gate: string;
  terminal: string;
  delay?: number;
  aircraft: string;
}

export default function App() {
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [activeTab, setActiveTab] = useState<"flights" | "search" | "alerts" | "profile">("flights");

  return (
    <div className="relative">
      {selectedFlight ? (
        <FlightDetails
          flight={selectedFlight}
          onBack={() => setSelectedFlight(null)}
        />
      ) : (
        <FlightDashboard onFlightSelect={setSelectedFlight} />
      )}
      
      {/* Bottom Navigation - Always visible */}
      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
