import { useState } from "react";
import { Plane, Clock, AlertCircle, CheckCircle, Search, RefreshCw } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { motion } from "motion/react";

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

const mockFlights: Flight[] = [
  {
    id: "1",
    flightNumber: "AA 1234",
    airline: "American Airlines",
    origin: "JFK",
    destination: "LAX",
    departureTime: "10:30",
    arrivalTime: "14:45",
    status: "boarding",
    gate: "A12",
    terminal: "T4",
    aircraft: "B737-800",
  },
  {
    id: "2",
    flightNumber: "UA 5678",
    airline: "United Airlines",
    origin: "SFO",
    destination: "ORD",
    departureTime: "11:15",
    arrivalTime: "17:30",
    status: "delayed",
    gate: "B08",
    terminal: "T3",
    delay: 45,
    aircraft: "B787-9",
  },
  {
    id: "3",
    flightNumber: "DL 9012",
    airline: "Delta Airlines",
    origin: "ATL",
    destination: "MIA",
    departureTime: "09:00",
    arrivalTime: "11:15",
    status: "departed",
    gate: "C21",
    terminal: "T2",
    aircraft: "A320",
  },
  {
    id: "4",
    flightNumber: "SW 3456",
    airline: "Southwest Airlines",
    origin: "DEN",
    destination: "PHX",
    departureTime: "12:45",
    arrivalTime: "14:30",
    status: "on-time",
    gate: "D15",
    terminal: "T1",
    aircraft: "B737-700",
  },
  {
    id: "5",
    flightNumber: "AA 7890",
    airline: "American Airlines",
    origin: "BOS",
    destination: "SEA",
    departureTime: "08:30",
    arrivalTime: "11:45",
    status: "arrived",
    gate: "A05",
    terminal: "T4",
    aircraft: "B757-200",
  },
  {
    id: "6",
    flightNumber: "UA 2468",
    airline: "United Airlines",
    origin: "LAX",
    destination: "JFK",
    departureTime: "13:20",
    arrivalTime: "21:35",
    status: "delayed",
    gate: "B12",
    terminal: "T3",
    delay: 30,
    aircraft: "B777-300ER",
  },
];

interface FlightDashboardProps {
  onFlightSelect: (flight: Flight) => void;
}

export function FlightDashboard({ onFlightSelect }: FlightDashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredFlights = mockFlights.filter(
    (flight) =>
      flight.flightNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      flight.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      flight.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      flight.airline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusConfig = (status: Flight["status"]) => {
    switch (status) {
      case "on-time":
        return { 
          color: "bg-green-600", 
          textColor: "text-green-600",
          bgLight: "bg-green-50",
          icon: CheckCircle, 
          text: "On Time" 
        };
      case "delayed":
        return { 
          color: "bg-red-600", 
          textColor: "text-red-600",
          bgLight: "bg-red-50",
          icon: AlertCircle, 
          text: "Delayed" 
        };
      case "boarding":
        return { 
          color: "bg-blue-600", 
          textColor: "text-blue-600",
          bgLight: "bg-blue-50",
          icon: Plane, 
          text: "Boarding" 
        };
      case "departed":
        return { 
          color: "bg-purple-600", 
          textColor: "text-purple-600",
          bgLight: "bg-purple-50",
          icon: Plane, 
          text: "In Flight" 
        };
      case "arrived":
        return { 
          color: "bg-gray-600", 
          textColor: "text-gray-600",
          bgLight: "bg-gray-50",
          icon: CheckCircle, 
          text: "Arrived" 
        };
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* Header - Fixed at top for mobile */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl sm:text-3xl">Flight Tracker</h1>
              <p className="text-sm sm:text-base text-gray-600 mt-1">Live Flight Updates</p>
            </div>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-3 sm:p-4 bg-blue-600 text-white rounded-full shadow-lg active:bg-blue-700 min-w-[48px] min-h-[48px] flex items-center justify-center"
              aria-label="Refresh flights"
            >
              <RefreshCw 
                className={`w-5 h-5 sm:w-6 sm:h-6 ${isRefreshing ? 'animate-spin' : ''}`} 
              />
            </motion.button>
          </div>

          {/* Search Bar - Larger touch target */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search flight, airport, airline..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 sm:h-14 text-base sm:text-lg border-2 border-gray-300 focus:border-blue-600"
              aria-label="Search flights"
            />
          </div>
        </div>
      </div>

      {/* Flight List - Scrollable content */}
      <div className="p-4 sm:p-6 space-y-3 sm:space-y-4 max-w-7xl mx-auto">
        {filteredFlights.length === 0 ? (
          <Card className="p-8 text-center bg-white">
            <Plane className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-lg text-gray-600">No flights found</p>
            <p className="text-sm text-gray-500 mt-2">Try a different search term</p>
          </Card>
        ) : (
          filteredFlights.map((flight, index) => {
            const statusConfig = getStatusConfig(flight.status);
            const StatusIcon = statusConfig.icon;

            return (
              <motion.div
                key={flight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  className="bg-white shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer active:scale-[0.98] overflow-hidden"
                  onClick={() => onFlightSelect(flight)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Flight ${flight.flightNumber} from ${flight.origin} to ${flight.destination}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      onFlightSelect(flight);
                    }
                  }}
                >
                  {/* Mobile Layout (< 640px) */}
                  <div className="sm:hidden p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-xl mb-1">{flight.flightNumber}</div>
                        <div className="text-sm text-gray-600">{flight.airline}</div>
                      </div>
                      <Badge
                        className={`${statusConfig.color} text-white flex items-center gap-1.5 px-3 py-1.5 text-sm`}
                      >
                        <StatusIcon className="w-4 h-4" />
                        {statusConfig.text}
                      </Badge>
                    </div>

                    {/* Route - Vertical for mobile */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex-1">
                        <div className="text-3xl">{flight.origin}</div>
                        <div className="text-base text-gray-600 mt-1">
                          {flight.departureTime}
                        </div>
                      </div>

                      <div className="flex flex-col items-center gap-1">
                        <Plane className="w-6 h-6 text-gray-500 rotate-90" />
                        <div className="text-xs text-gray-500">
                          {flight.delay ? `+${flight.delay}m` : ''}
                        </div>
                      </div>

                      <div className="flex-1 text-right">
                        <div className="text-3xl">{flight.destination}</div>
                        <div className="text-base text-gray-600 mt-1">
                          {flight.arrivalTime}
                        </div>
                      </div>
                    </div>

                    {/* Gate Info */}
                    <div className={`flex items-center justify-between p-3 rounded-lg ${statusConfig.bgLight}`}>
                      <div>
                        <div className="text-xs text-gray-600">Gate</div>
                        <div className="text-2xl">{flight.gate}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-600">Terminal</div>
                        <div className="text-2xl">{flight.terminal}</div>
                      </div>
                    </div>
                  </div>

                  {/* Tablet/Desktop Layout (>= 640px) */}
                  <div className="hidden sm:block p-5 lg:p-6">
                    <div className="flex items-center gap-4 lg:gap-6">
                      {/* Flight Number & Status */}
                      <div className="flex-shrink-0 min-w-[140px]">
                        <div className="text-xl lg:text-2xl mb-2">{flight.flightNumber}</div>
                        <Badge
                          className={`${statusConfig.color} text-white flex items-center gap-1.5 px-3 py-1.5`}
                        >
                          <StatusIcon className="w-4 h-4" />
                          {statusConfig.text}
                        </Badge>
                      </div>

                      {/* Route - Horizontal */}
                      <div className="flex-1 flex items-center gap-3 lg:gap-4">
                        <div className="text-center min-w-[80px]">
                          <div className="text-2xl lg:text-3xl">{flight.origin}</div>
                          <div className="text-sm lg:text-base text-gray-600 mt-1">
                            {flight.departureTime}
                          </div>
                        </div>

                        <div className="flex-1 flex items-center justify-center px-4">
                          <div className="w-full h-1 bg-gray-300 relative rounded-full">
                            <Plane className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-gray-600 rotate-90" />
                          </div>
                        </div>

                        <div className="text-center min-w-[80px]">
                          <div className="text-2xl lg:text-3xl">{flight.destination}</div>
                          <div className="text-sm lg:text-base text-gray-600 mt-1">
                            {flight.arrivalTime}
                          </div>
                        </div>
                      </div>

                      {/* Gate & Terminal */}
                      <div className="flex-shrink-0 flex gap-4">
                        <div className="text-center min-w-[70px]">
                          <div className="text-xs lg:text-sm text-gray-600 mb-1">Gate</div>
                          <div className="text-2xl lg:text-3xl">{flight.gate}</div>
                        </div>
                        <div className="text-center min-w-[70px]">
                          <div className="text-xs lg:text-sm text-gray-600 mb-1">Terminal</div>
                          <div className="text-2xl lg:text-3xl">{flight.terminal}</div>
                        </div>
                      </div>

                      {/* Delay indicator */}
                      {flight.delay && (
                        <div className="flex-shrink-0">
                          <div className="flex items-center gap-2 text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                            <Clock className="w-5 h-5" />
                            <span className="text-base">+{flight.delay} min</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
