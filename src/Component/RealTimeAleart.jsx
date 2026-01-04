import {
  AlertTriangle,
  Battery,
  Bell,
  Car,
  Clock,
  Gauge,
  MapPin,
  Shield,
  Thermometer,
  User,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import alertSound from "../assets/siren-alert-96052.mp3";

const RealTimeAlert = () => {
  const [alerts, setAlerts] = useState([]);
  const [activeAlerts, setActiveAlerts] = useState(0);
  const [isSoundOn, setIsSoundOn] = useState(true);
  const [driverStatus, setDriverStatus] = useState("normal");
  const [vehicleStatus, setVehicleStatus] = useState({
    speed: 65,
    fuel: 78,
    battery: 92,
    engineTemp: 85,
    location: "Dhaka-Chittagong Highway",
    coordinates: { lat: 23.8103, lng: 90.4125 },
  });

  const audioRef = useRef(null);

  // Alert types and message data
  const alertTypes = {
    SPEEDING: {
      id: 1,
      type: "SPEED_LIMIT_EXCEEDED",
      title: "Speed Limit Exceeded!",
      message: "Vehicle speed exceeds 120 km/h. Safe limit is 100 km/h.",
      severity: "HIGH",
      icon: "🚨",
      color: "bg-red-500",
    },
    FATIGUE: {
      id: 2,
      type: "DRIVER_FATIGUE",
      title: "Driver Fatigue Detected!",
      message: "Driver fatigue symptoms detected. Recommended to take rest.",
      severity: "HIGH",
      icon: "😴",
      color: "bg-orange-500",
    },
    DISTRACTION: {
      id: 3,
      type: "DRIVER_DISTRACTION",
      title: "Driver Distraction!",
      message: "Driver is using mobile phone. Keep eyes on the road.",
      severity: "MEDIUM",
      icon: "📱",
      color: "bg-yellow-500",
    },
    WEATHER: {
      id: 4,
      type: "ADVERSE_WEATHER",
      title: "Bad Weather Alert!",
      message: "Heavy rain expected in next 5 km. Reduce speed.",
      severity: "MEDIUM",
      icon: "🌧️",
      color: "bg-blue-500",
    },
    ROAD_CONDITION: {
      id: 5,
      type: "POOR_ROAD_CONDITION",
      title: "Poor Road Condition!",
      message: "Road maintenance ahead for 2 km. Drive carefully.",
      severity: "MEDIUM",
      icon: "🚧",
      color: "bg-amber-500",
    },
    COLLISION_RISK: {
      id: 6,
      type: "COLLISION_RISK",
      title: "Collision Risk!",
      message: "Vehicle ahead suddenly braking within 50 meters. Stay alert.",
      severity: "CRITICAL",
      icon: "⚠️",
      color: "bg-purple-500",
    },
    LANE_DEPARTURE: {
      id: 7,
      type: "LANE_DEPARTURE",
      title: "Lane Departure!",
      message: "Vehicle is drifting from lane. Control steering.",
      severity: "MEDIUM",
      icon: "↔️",
      color: "bg-pink-500",
    },
    PEDESTRIAN: {
      id: 8,
      type: "PEDESTRIAN_CROSSING",
      title: "Pedestrian Crossing!",
      message: "Pedestrian crossing ahead. Reduce speed and be cautious.",
      severity: "MEDIUM",
      icon: "🚶",
      color: "bg-green-500",
    },
    SPEED_CAMERA: {
      id: 9,
      type: "SPEED_CAMERA_ZONE",
      title: "Speed Camera Zone!",
      message: "Speed camera ahead in 500 meters. Maintain 80 km/h speed.",
      severity: "LOW",
      icon: "📹",
      color: "bg-indigo-500",
    },
    MAINTENANCE: {
      id: 10,
      type: "VEHICLE_MAINTENANCE",
      title: "Vehicle Maintenance Required!",
      message: "Brake pads at 15% remaining. Service required soon.",
      severity: "MEDIUM",
      icon: "🔧",
      color: "bg-gray-500",
    },
  };

  // Play alert sound function
  const playAlertSound = () => {
    if (isSoundOn && audioRef.current) {
      // Reset audio to start
      audioRef.current.currentTime = 0;
      audioRef.current
        .play()
        .catch((e) => console.log("Audio play failed:", e));
    }
  };

  // Add alert function
  const addAlert = (alertType) => {
    const newAlert = {
      ...alertType,
      id: Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      isActive: true,
    };

    setAlerts((prev) => [newAlert, ...prev.slice(0, 9)]); // Max 10 alerts
    setActiveAlerts((prev) => prev + 1);

    // Play sound
    playAlertSound();

    // Deactivate alert after 10 seconds
    setTimeout(() => {
      setAlerts((prev) =>
        prev.map((alert) =>
          alert.id === newAlert.id ? { ...alert, isActive: false } : alert
        )
      );
      setActiveAlerts((prev) => Math.max(0, prev - 1));
    }, 10000);
  };

  // Clear all alerts
  const clearAlerts = () => {
    setAlerts([]);
    setActiveAlerts(0);
  };

  // Trigger random alert (for demo)
  const triggerRandomAlert = () => {
    const alertKeys = Object.keys(alertTypes);
    const randomKey = alertKeys[Math.floor(Math.random() * alertKeys.length)];
    addAlert(alertTypes[randomKey]);
  };

  // Vehicle status update simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Random speed change (55-130 km/h)
      const newSpeed = Math.floor(Math.random() * 75) + 55;

      // Trigger alert if speed exceeds 120 km/h
      if (newSpeed > 120 && Math.random() > 0.7) {
        addAlert(alertTypes.SPEEDING);
      }

      // Random alert trigger (10% chance per second)
      if (Math.random() > 0.9) {
        const alertKeys = Object.keys(alertTypes);
        const randomKey =
          alertKeys[Math.floor(Math.random() * alertKeys.length)];
        addAlert(alertTypes[randomKey]);
      }

      // Update vehicle status
      setVehicleStatus((prev) => ({
        ...prev,
        speed: newSpeed,
        fuel: Math.max(0, prev.fuel - 0.1),
        battery: Math.max(0, prev.battery - 0.05),
        engineTemp: Math.min(120, prev.engineTemp + (Math.random() - 0.5) * 2),
      }));

      // Driver status simulation
      if (Math.random() > 0.95) {
        setDriverStatus("fatigued");
        addAlert(alertTypes.FATIGUE);
      } else if (Math.random() > 0.9) {
        setDriverStatus("distracted");
        addAlert(alertTypes.DISTRACTION);
      } else {
        setDriverStatus("normal");
      }
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, []);

  // Get color based on severity
  const getSeverityColor = (severity) => {
    switch (severity) {
      case "CRITICAL":
        return "bg-gradient-to-r from-red-600 to-pink-600";
      case "HIGH":
        return "bg-gradient-to-r from-red-500 to-orange-500";
      case "MEDIUM":
        return "bg-gradient-to-r from-yellow-500 to-amber-500";
      case "LOW":
        return "bg-gradient-to-r from-blue-500 to-cyan-500";
      default:
        return "bg-gradient-to-r from-gray-500 to-gray-600";
    }
  };

  // Get driver status color
  const getDriverStatusColor = () => {
    switch (driverStatus) {
      case "normal":
        return "bg-green-100 text-green-800 border-green-300";
      case "fatigued":
        return "bg-red-100 text-red-800 border-red-300";
      case "distracted":
        return "bg-orange-100 text-orange-800 border-orange-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-900 to-red-700 p-6 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="relative">
                <Bell className="h-10 w-10 text-white animate-pulse" />
                {activeAlerts > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center animate-bounce">
                    {activeAlerts}
                  </span>
                )}
              </div>
              <div>
                <h1 className="text-3xl font-bold">
                  🚨 SafeDrive AI Real-Time Alert System
                </h1>
                <p className="text-red-200">
                  Driver Safety Monitoring & Emergency Alerts
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSoundOn(!isSoundOn)}
                className={`p-3 rounded-full ${
                  isSoundOn ? "bg-green-600" : "bg-gray-700"
                }`}
              >
                {isSoundOn ? (
                  <Volume2 className="h-6 w-6" />
                ) : (
                  <VolumeX className="h-6 w-6" />
                )}
              </button>
              <button
                onClick={triggerRandomAlert}
                className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg font-bold hover:opacity-90 transition-opacity"
              >
                Test Alert
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Vehicle and Driver Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Vehicle Status Card */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center">
                  <Car className="mr-3" /> Vehicle Status
                </h2>
                <span className="px-3 py-1 bg-green-900 text-green-300 rounded-full text-sm">
                  ONLINE
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                  <div className="flex items-center">
                    <Gauge className="mr-3 text-red-400" />
                    <span>Speed</span>
                  </div>
                  <div
                    className={`text-2xl font-bold ${
                      vehicleStatus.speed > 100
                        ? "text-red-400 animate-pulse"
                        : "text-green-400"
                    }`}
                  >
                    {vehicleStatus.speed} km/h
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                  <div className="flex items-center">
                    <Battery className="mr-3 text-blue-400" />
                    <span>Battery</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-400">
                    {vehicleStatus.battery}%
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                  <div className="flex items-center">
                    <Zap className="mr-3 text-yellow-400" />
                    <span>Fuel</span>
                  </div>
                  <div className="text-2xl font-bold text-yellow-400">
                    {vehicleStatus.fuel}%
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-lg">
                  <div className="flex items-center">
                    <Thermometer className="mr-3 text-orange-400" />
                    <span>Engine Temperature</span>
                  </div>
                  <div className="text-2xl font-bold text-orange-400">
                    {Math.round(vehicleStatus.engineTemp)}°C
                  </div>
                </div>

                <div className="p-3 bg-gray-700/50 rounded-lg">
                  <div className="flex items-center mb-2">
                    <MapPin className="mr-3 text-green-400" />
                    <span className="font-medium">Location</span>
                  </div>
                  <p className="text-gray-300 text-sm">
                    {vehicleStatus.location}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">
                    {vehicleStatus.coordinates.lat.toFixed(4)},{" "}
                    {vehicleStatus.coordinates.lng.toFixed(4)}
                  </p>
                </div>
              </div>
            </div>

            {/* Driver Status Card */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 shadow-lg">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <User className="mr-3" /> Driver Status
              </h2>

              <div
                className={`p-4 rounded-xl border-2 ${getDriverStatusColor()} mb-4`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-lg">Status</div>
                    <div className="text-sm capitalize">
                      {driverStatus === "normal" && "Normal Status ✅"}
                      {driverStatus === "fatigued" && "Fatigue Symptoms ⚠️"}
                      {driverStatus === "distracted" && "Distracted 📱"}
                    </div>
                  </div>
                  <div className="text-4xl">
                    {driverStatus === "normal" && "😊"}
                    {driverStatus === "fatigued" && "😴"}
                    {driverStatus === "distracted" && "📱"}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-700/50 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">❤️</div>
                  <div className="font-bold">Heart Rate</div>
                  <div className="text-xl">72 BPM</div>
                </div>

                <div className="bg-gray-700/50 p-4 rounded-lg text-center">
                  <div className="text-3xl mb-2">👁️</div>
                  <div className="font-bold">Eyes Closed</div>
                  <div className="text-xl">2.3 seconds</div>
                </div>
              </div>
            </div>

            {/* Alert Controls */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 shadow-lg">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Shield className="mr-3" /> Alert Control
              </h2>

              <div className="space-y-4">
                <button
                  onClick={() => addAlert(alertTypes.SPEEDING)}
                  className="w-full p-4 bg-gradient-to-r from-red-700 to-red-800 rounded-lg text-left hover:opacity-90 transition-opacity"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold">Test Speed Alert</div>
                      <div className="text-sm text-red-200">
                        Speed limit exceeded simulation
                      </div>
                    </div>
                    <span className="text-2xl">🚨</span>
                  </div>
                </button>

                <button
                  onClick={() => addAlert(alertTypes.COLLISION_RISK)}
                  className="w-full p-4 bg-gradient-to-r from-purple-700 to-pink-700 rounded-lg text-left hover:opacity-90 transition-opacity"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold">Test Collision Risk</div>
                      <div className="text-sm text-purple-200">
                        Sudden brake simulation
                      </div>
                    </div>
                    <span className="text-2xl">⚠️</span>
                  </div>
                </button>

                <button
                  onClick={clearAlerts}
                  className="w-full p-4 bg-gradient-to-r from-gray-700 to-gray-800 rounded-lg text-left hover:opacity-90 transition-opacity"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold">Clear All Alerts</div>
                      <div className="text-sm text-gray-300">
                        Remove all active alerts
                      </div>
                    </div>
                    <span className="text-2xl">🗑️</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Alert List */}
          <div className="lg:col-span-2">
            {/* Alert Status Bar */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-6 mb-6 border border-gray-700 shadow-lg">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    🚨 Active Alerts: {activeAlerts}
                  </h2>
                  <p className="text-gray-400">
                    Real-Time Safety Monitoring System
                  </p>
                </div>
                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                  <div className="text-center">
                    <div className="text-3xl animate-pulse">📡</div>
                    <div className="text-sm">Live Tracking</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl">🎯</div>
                    <div className="text-sm">AI Detection</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl">🔊</div>
                    <div className="text-sm">
                      {isSoundOn ? "Sound ON" : "Sound OFF"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Alert List */}
            <div className="space-y-4">
              {alerts.length === 0 ? (
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-12 text-center border border-gray-700">
                  <div className="w-24 h-24 bg-gradient-to-r from-green-900 to-emerald-900 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-4xl">✅</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">No Alerts</h3>
                  <p className="text-gray-400 mb-8">
                    Everything is normal. Drive safely.
                  </p>
                  <button
                    onClick={triggerRandomAlert}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-bold hover:opacity-90 transition-opacity"
                  >
                    Generate Test Alert
                  </button>
                </div>
              ) : (
                alerts.map((alert, index) => (
                  <div
                    key={alert.id}
                    className={`${getSeverityColor(
                      alert.severity
                    )} rounded-2xl p-6 border-2 border-white/20 transform transition-all duration-300 hover:scale-[1.02] ${
                      alert.isActive ? "animate-pulse shadow-2xl" : "opacity-80"
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                      <div className="flex items-start md:items-center mb-4 md:mb-0">
                        <span className="text-4xl mr-4">{alert.icon}</span>
                        <div>
                          <h3 className="text-xl font-bold mb-1">
                            {alert.title}
                          </h3>
                          <p className="text-white/90">{alert.message}</p>
                          <div className="flex items-center mt-2">
                            <Clock className="h-4 w-4 mr-1" />
                            <span className="text-sm">{alert.timestamp}</span>
                            <span className="mx-2">•</span>
                            <span className="text-sm capitalize">
                              {alert.severity} Priority
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div
                          className={`px-4 py-2 rounded-full ${
                            alert.isActive ? "bg-white/20" : "bg-black/20"
                          }`}
                        >
                          {alert.isActive ? (
                            <span className="flex items-center">
                              <span className="h-2 w-2 bg-red-400 rounded-full animate-ping mr-2"></span>
                              ACTIVE
                            </span>
                          ) : (
                            <span>RESOLVED</span>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            setAlerts((prev) =>
                              prev.filter((a) => a.id !== alert.id)
                            );
                            setActiveAlerts((prev) => Math.max(0, prev - 1));
                          }}
                          className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                        >
                          ❌
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Alert Type Statistics */}
            <div className="mt-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700">
              <h2 className="text-2xl font-bold mb-6">Alert Types</h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {Object.values(alertTypes)
                  .slice(0, 10)
                  .map((type, index) => (
                    <div
                      key={index}
                      className="bg-gray-700/50 p-4 rounded-lg text-center hover:bg-gray-600/50 transition-colors cursor-pointer"
                      onClick={() => addAlert(type)}
                    >
                      <div className="text-2xl mb-2">{type.icon}</div>
                      <div className="text-sm font-medium truncate">
                        {type.title.split("!")[0]}
                      </div>
                      <div className="text-xs text-gray-400 mt-1 capitalize">
                        {type.severity}
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Notice */}
            <div className="mt-8 bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-2xl p-6 border border-blue-700/50">
              <div className="flex items-start">
                <span className="text-3xl mr-4">💡</span>
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    How the System Works?
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>
                      • Collects real-time data from vehicle cameras & sensors
                    </li>
                    <li>• AI model analyzes driver behavior</li>
                    <li>• Detects speed, lane departure, fatigue, etc.</li>
                    <li>
                      • Instant visual and audio alerts when risk detected
                    </li>
                    <li>• Real-time notifications to supervisor</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-black border-t border-gray-800 mt-8">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <AlertTriangle className="h-8 w-8 text-red-500 mr-3" />
              <div>
                <div className="font-bold">SafeDrive AI Alert System</div>
                <div className="text-sm text-gray-400">
                  Driver Safety Monitoring v2.0
                </div>
              </div>
            </div>
            <div className="text-center md:text-right">
              <div className="text-sm text-gray-400">
                <span className="flex items-center justify-center md:justify-end">
                  <span className="h-2 w-2 bg-green-500 rounded-full animate-ping mr-2"></span>
                  Live Connection: Active
                </span>
                Last Updated: {new Date().toLocaleTimeString()}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Hidden Audio Element */}
      <audio ref={audioRef} src={alertSound} preload="auto" />
    </div>
  );
};

export default RealTimeAlert;
