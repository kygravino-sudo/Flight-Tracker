import { ArrowLeft, Plane, Clock, MapPin, Users, Briefcase, Cloud, Wind } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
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

interface FlightDetailsProps {
  flight: Flight;
  onBack: () => void;
}

export function FlightDetails({ flight, onBack }: FlightDetailsProps) {
  const getStatusColor = (status: Flight["status"]) => {
    switch (status) {
      case "on-time":
        return "bg-green-600";
      case "delayed":
        return "bg-red-600";
      case "boarding":
        return "bg-blue-600";
      case "departed":
        return "bg-purple-600";
      case "arrived":
        return "bg-gray-600";
    }
  };

  const getStatusText = (status: Flight["status"]) => {
    switch (status) {
      case "on-time":
        return "On Time";
      case "delayed":
        return "Delayed";
      case "boarding":
        return "Boarding Now";
      case "departed":
        return "In Flight";
      case "arrived":
        return "Arrived";
    }
  };

  const getProgressValue = (status: Flight["status"]) => {
    switch (status) {
      case "on-time":
      case "boarding":
        return 20;
      case "delayed":
        return 10;
      case "departed":
        return 65;
      case "arrived":
        return 100;
      default:
        return 0;
    }
  };

  const getBgLightColor = (status: Flight["status"]) => {
    switch (status) {
      case "on-time":
        return "bg-green-50";
      case "delayed":
        return "bg-red-50";
      case "boarding":
        return "bg-blue-50";
      case "departed":
        return "bg-purple-50";
      case "arrived":
        return "bg-gray-50";
    }
  };

  const getTextColor = (status: Flight["status"]) => {
    switch (status) {
      case "on-time":
        return "text-green-700";
      case "delayed":
        return "text-red-700";
      case "boarding":
        return "text-blue-700";
      case "departed":
        return "text-purple-700";
      case "arrived":
        return "text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* Header with Back Button - Fixed */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="p-4 sm:p-6">
          <motion.div whileTap={{ scale: 0.97 }}>
            <Button
              onClick={onBack}
              variant="ghost"
              className="h-12 sm:h-14 px-4 sm:px-6 text-base sm:text-lg min-w-[48px]"
              aria-label="Back to dashboard"
            >
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
              <span className="hidden sm:inline">Back to Dashboard</span>
              <span className="sm:hidden">Back</span>
            </Button>
          </motion.div>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 max-w-5xl mx-auto">
        {/* Flight Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="bg-white shadow-lg overflow-hidden">
            <div className="p-5 sm:p-6 lg:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl mb-2">
                    {flight.flightNumber}
                  </h1>
                  <p className="text-lg sm:text-xl text-gray-600">{flight.airline}</p>
                </div>
                <Badge
                  className={`${getStatusColor(flight.status)} text-white px-4 sm:px-6 py-2 sm:py-3 text-base sm:text-lg self-start`}
                >
                  {getStatusText(flight.status)}
                </Badge>
              </div>

              {/* Route Display - Responsive */}
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center justify-between gap-4 sm:gap-6 mb-4">
                  <div className="flex-1">
                    <div className="text-xs sm:text-sm text-gray-500 mb-1">Departure</div>
                    <div className="text-4xl sm:text-5xl lg:text-6xl">
                      {flight.origin}
                    </div>
                    <div className="text-xl sm:text-2xl lg:text-3xl text-gray-700 mt-2">
                      {flight.departureTime}
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <Plane className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400 rotate-90" />
                  </div>

                  <div className="flex-1 text-right">
                    <div className="text-xs sm:text-sm text-gray-500 mb-1">Arrival</div>
                    <div className="text-4xl sm:text-5xl lg:text-6xl">
                      {flight.destination}
                    </div>
                    <div className="text-xl sm:text-2xl lg:text-3xl text-gray-700 mt-2">
                      {flight.arrivalTime}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="relative mt-6">
                  <Progress 
                    value={getProgressValue(flight.status)} 
                    className="h-3 sm:h-4" 
                  />
                  <motion.div
                    initial={{ left: "0%" }}
                    animate={{ left: `${getProgressValue(flight.status)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="absolute top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className={`${getStatusColor(flight.status)} rounded-full p-2 shadow-lg`}>
                      <Plane className="w-4 h-4 sm:w-5 sm:h-5 text-white rotate-90" />
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Gate & Terminal Info - Large Touch Targets */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-gray-50 p-4 sm:p-6 rounded-xl text-center min-h-[100px] sm:min-h-[120px] flex flex-col justify-center">
                  <div className="text-xs sm:text-sm text-gray-600 mb-2">Gate</div>
                  <div className="text-4xl sm:text-5xl lg:text-6xl">{flight.gate}</div>
                </div>
                <div className="bg-gray-50 p-4 sm:p-6 rounded-xl text-center min-h-[100px] sm:min-h-[120px] flex flex-col justify-center">
                  <div className="text-xs sm:text-sm text-gray-600 mb-2">Terminal</div>
                  <div className="text-4xl sm:text-5xl lg:text-6xl">{flight.terminal}</div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Flight Information Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          <Card className="bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="p-5 sm:p-6 min-h-[120px] sm:min-h-[140px] flex flex-col">
              <div className="flex items-start gap-3 sm:gap-4 mb-auto">
                <div className="p-3 sm:p-4 bg-blue-100 rounded-xl flex-shrink-0">
                  <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Aircraft</div>
                  <div className="text-xl sm:text-2xl">{flight.aircraft}</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="p-5 sm:p-6 min-h-[120px] sm:min-h-[140px] flex flex-col">
              <div className="flex items-start gap-3 sm:gap-4 mb-auto">
                <div className="p-3 sm:p-4 bg-green-100 rounded-xl flex-shrink-0">
                  <Users className="w-6 h-6 sm:w-7 sm:h-7 text-green-600" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Capacity</div>
                  <div className="text-xl sm:text-2xl">186 seats</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="p-5 sm:p-6 min-h-[120px] sm:min-h-[140px] flex flex-col">
              <div className="flex items-start gap-3 sm:gap-4 mb-auto">
                <div className="p-3 sm:p-4 bg-orange-100 rounded-xl flex-shrink-0">
                  <Wind className="w-6 h-6 sm:w-7 sm:h-7 text-orange-600" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Wind Speed</div>
                  <div className="text-xl sm:text-2xl">12 kts</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="p-5 sm:p-6 min-h-[120px] sm:min-h-[140px] flex flex-col">
              <div className="flex items-start gap-3 sm:gap-4 mb-auto">
                <div className="p-3 sm:p-4 bg-purple-100 rounded-xl flex-shrink-0">
                  <Cloud className="w-6 h-6 sm:w-7 sm:h-7 text-purple-600" />
                </div>
                <div>
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">Weather</div>
                  <div className="text-xl sm:text-2xl">Clear</div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Status-specific Alerts */}
        {flight.status === "boarding" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Card className="bg-blue-50 border-2 border-blue-200 shadow-md">
              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 sm:p-4 bg-blue-600 rounded-xl flex-shrink-0">
                    <Plane className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl mb-2 text-blue-900">
                      Boarding in Progress
                    </h3>
                    <p className="text-base sm:text-lg text-blue-800 leading-relaxed">
                      Please proceed to gate <strong>{flight.gate}</strong> in terminal{" "}
                      <strong>{flight.terminal}</strong>. Have your boarding pass and
                      identification ready for inspection.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {flight.delay && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Card className="bg-red-50 border-2 border-red-200 shadow-md">
              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 sm:p-4 bg-red-600 rounded-xl flex-shrink-0">
                    <Clock className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl mb-2 text-red-900">
                      Flight Delayed
                    </h3>
                    <p className="text-base sm:text-lg text-red-800 leading-relaxed">
                      This flight is currently delayed by <strong>{flight.delay} minutes</strong>{" "}
                      due to air traffic control restrictions. Updated departure time will be
                      announced shortly. We apologize for any inconvenience.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {flight.status === "departed" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Card className="bg-purple-50 border-2 border-purple-200 shadow-md">
              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 sm:p-4 bg-purple-600 rounded-xl flex-shrink-0">
                    <Plane className="w-6 h-6 sm:w-7 sm:h-7 text-white rotate-90" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl mb-2 text-purple-900">
                      Flight En Route
                    </h3>
                    <p className="text-base sm:text-lg text-purple-800 leading-relaxed">
                      This flight has departed and is currently en route to{" "}
                      <strong>{flight.destination}</strong>. Estimated arrival time is{" "}
                      <strong>{flight.arrivalTime}</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
