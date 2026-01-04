import { useState } from "react";

const RoadAnalysis = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [selectedArea, setSelectedArea] = useState(null);
  const [currentCity, setCurrentCity] = useState("Search Any Road Worldwide");

  // MAIN FUNCTION: Get EVERYTHING from Backend which calls DeepSeek AI
  const getCompleteRoadAnalysisFromBackend = async (locationQuery) => {
    try {
      console.log("Calling backend API for:", locationQuery);

      const response = await fetch(
        "http://localhost:5000/api/deepseek/road-analysis",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ locationQuery }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Check if we got an error response with fallback
      if (data.error && data.fallback) {
        console.warn("Using fallback data:", data.error);
        return data.fallback;
      }

      return data;
    } catch (err) {
      console.error("Backend API error:", err);
      throw new Error("Service temporarily unavailable. Please try again.");
    }
  };

  // Handle search - Get EVERYTHING from Backend
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setShowAnalysis(false);

    try {
      console.log("Starting search for:", searchQuery);

      // Get COMPLETE analysis from Backend (which calls DeepSeek)
      const completeAnalysis = await getCompleteRoadAnalysisFromBackend(
        searchQuery
      );

      console.log("Got analysis:", completeAnalysis);

      setSelectedArea(completeAnalysis);
      setCurrentCity(completeAnalysis.location || searchQuery);
      setShowAnalysis(true);
    } catch (err) {
      console.error("Search error:", err);
      setError(
        err.message ||
          "Failed to analyze. Try: 'Times Square NY' or 'Dhaka Airport Road'"
      );
    } finally {
      setLoading(false);
    }
  };

  // Get user location and search
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        // Create a query from coordinates
        const query = `Location at coordinates ${latitude.toFixed(
          4
        )}, ${longitude.toFixed(4)}`;
        setSearchQuery(query);

        // Trigger search for this location
        setTimeout(() => {
          const event = new Event("submit", { bubbles: true });
          document.querySelector("form").dispatchEvent(event);
        }, 100);
      },
      (error) => {
        setError(`Location error: ${error.message}`);
        setLoading(false);
      }
    );
  };

  // UI Helper functions
  const getRiskColor = (level) => {
    if (!level) return "bg-gray-100 text-gray-800";
    switch (level.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "high":
        return "bg-orange-100 text-orange-800";
      case "critical":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getRoadTypeIcon = (type) => {
    if (!type) return "🛣️";
    const typeLower = type.toLowerCase();
    if (typeLower.includes("highway")) return "🛣️";
    if (typeLower.includes("commercial")) return "🏪";
    if (typeLower.includes("market")) return "🛍️";
    if (typeLower.includes("residential")) return "🏘️";
    if (typeLower.includes("rural")) return "🌾";
    if (typeLower.includes("shopping")) return "🛒";
    return "🛣️";
  };

  const getTrafficIcon = (density) => {
    if (!density) return "🚗";
    switch (density.toLowerCase()) {
      case "low":
        return "🚗";
      case "medium":
        return "🚙🚗";
      case "high":
        return "🚗🚙🚕";
      default:
        return "🚗";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🚦 SafeDrive AI — Road Safety Analyzer
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Search any road, street, or location worldwide. SafeDrive AI
            produces practical, real-time safety insights and driving
            recommendations.
          </p>
          <div className="mt-4 inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 rounded-full">
            <span className="mr-2">⚡</span>
            Powered by SafeDrive AI • Real-time insights
          </div>
        </div>

        {/* Dynamic Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl p-6 mb-8 shadow-lg">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h2 className="text-2xl font-bold mb-2">
                {currentCity === "Search Any Road Worldwide"
                  ? "🌍 Search Any Road Worldwide"
                  : `📍 Analyzing: ${currentCity}`}
              </h2>
              <p className="text-blue-100">
                {currentCity === "Search Any Road Worldwide"
                  ? "Enter any road name, intersection, or location"
                  : "Complete AI-generated safety analysis"}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold">🤖</div>
                <div className="text-sm">SafeDrive</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">⚡</div>
                <div className="text-sm">Real-time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">🌎</div>
                <div className="text-sm">Global</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Search */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="mr-2">🔍</span>
                AI Road Search
              </h2>

              <form onSubmit={handleSearch} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Enter ANY Road or Location
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      🌍
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g., 'Times Square', 'Shibuya Crossing', 'Zindabazar Road'"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Try any road worldwide: highways, streets, intersections,
                    areas
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading || !searchQuery.trim()}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium py-3 px-4 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      AI Analyzing...
                    </>
                  ) : (
                    <>
                      <span className="mr-2">🤖</span>
                      Get AI Analysis
                    </>
                  )}
                </button>
              </form>

              <button
                onClick={getCurrentLocation}
                disabled={loading}
                className="w-full mt-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="mr-2">📍</span>
                Analyze Current Location
              </button>

              {/* Example Searches */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <span className="mr-2">🚀</span>
                  Try These Examples
                </h3>
                <div className="space-y-2">
                  {[
                    "Times Square New York",
                    "Shibuya Crossing Tokyo",
                    "Zindabazar Sylhet",
                    "Dhaka-Chittagong Highway",
                    "Bandar Bazar Market Road",
                    "Oxford Street London",
                    "Howapara Residential Area",
                    "Champs-Élysées Paris",
                    "Naya Sarak Wholesale Area",
                    "Amberkhana Shopping District",
                  ].map((example) => (
                    <button
                      key={example}
                      onClick={() => {
                        setSearchQuery(example);
                        setTimeout(() => {
                          const submitEvent = new Event("submit", {
                            bubbles: true,
                          });
                          document
                            .querySelector("form")
                            .dispatchEvent(submitEvent);
                        }, 100);
                      }}
                      className="w-full text-left p-3 rounded-lg hover:bg-purple-50 transition-colors group border border-gray-100"
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-medium text-gray-900 group-hover:text-purple-700">
                          {example}
                        </div>
                        <span className="text-gray-400 group-hover:text-purple-600">
                          →
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Status */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <span className="mr-2">⚡</span>
                  AI Analysis Includes
                </h3>
                <div className="space-y-2">
                  {[
                    "Realistic accident statistics",
                    "Local weather conditions",
                    "Traffic patterns",
                    "Safety recommendations",
                    "Emergency contacts",
                    "Road conditions",
                    "Parking availability",
                    "Risk assessment",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center p-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - AI Results */}
          <div className="lg:col-span-2">
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-lg">
                <div className="flex">
                  <span className="mr-3">⚠️</span>
                  <div>
                    <p className="text-red-700">{error}</p>
                    <p className="text-red-600 text-sm mt-1">
                      Try a different search like "Main Street" or be more
                      specific
                    </p>
                  </div>
                </div>
              </div>
            )}

            {showAnalysis && selectedArea ? (
              <div className="space-y-6">
                {/* Area Header */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-6">
                    <div>
                      <div className="flex items-center mb-2">
                        <span className="mr-2 text-2xl">
                          {getRoadTypeIcon(selectedArea.roadType)}
                        </span>
                        <h2 className="text-2xl font-bold text-gray-900">
                          {selectedArea.areaName}
                        </h2>
                      </div>
                      <div className="flex items-center text-gray-600 mb-2">
                        <span className="mr-2">📍</span>
                        {selectedArea.location}
                        {selectedArea.coordinates && (
                          <span className="ml-2 text-sm">
                            ({selectedArea.coordinates.lat?.toFixed(4)},{" "}
                            {selectedArea.coordinates.lon?.toFixed(4)})
                          </span>
                        )}
                      </div>
                      <div className="flex items-center text-gray-600">
                        <span className="mr-2">
                          {getRoadTypeIcon(selectedArea.roadType)}
                        </span>
                        {selectedArea.roadType}
                        <span className="mx-2">•</span>
                        <span className="mr-2">
                          {getTrafficIcon(selectedArea.trafficDensity)}
                        </span>
                        {selectedArea.trafficDensity} Traffic
                      </div>
                    </div>
                    <div className="flex flex-col items-end mt-4 md:mt-0">
                      <span
                        className={`px-4 py-2 rounded-full font-bold text-lg mb-2 ${getRiskColor(
                          selectedArea.riskLevel
                        )}`}
                      >
                        {selectedArea.riskLevel} Risk
                      </span>
                      <div className="text-sm text-gray-500 flex items-center">
                        <span className="mr-1">🤖</span>
                        AI Generated • {selectedArea.lastUpdated}
                      </div>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    {/* <div className="flex items-center px-3 py-2 bg-blue-50 rounded-lg">
                      <span className="mr-2">⚠️</span>
                      <div>
                        <div className="font-bold">
                          {selectedArea.accidentCount || "N/A"}
                        </div>
                        <div className="text-xs text-gray-600">
                          Accidents (10y)
                        </div>
                      </div>
                    </div> */}
                    <div className="flex items-center px-3 py-2 bg-green-50 rounded-lg">
                      <span className="mr-2">🚗</span>
                      <div>
                        <div className="font-bold">
                          {selectedArea.avgSpeed || "N/A"} km/h
                        </div>
                        <div className="text-xs text-gray-600">Avg Speed</div>
                      </div>
                    </div>
                    <div className="flex items-center px-3 py-2 bg-yellow-50 rounded-lg">
                      <span className="mr-2">🌡️</span>
                      <div>
                        <div className="font-bold">
                          {selectedArea.currentWeather?.temperature || "N/A"}°C
                        </div>
                        <div className="text-xs text-gray-600">
                          {selectedArea.currentWeather?.condition || "Weather"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center px-3 py-2 bg-purple-50 rounded-lg">
                      <span className="mr-2">🅿️</span>
                      <div>
                        <div className="font-bold">
                          {selectedArea.parkingAvailability || "N/A"}
                        </div>
                        <div className="text-xs text-gray-600">Parking</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                    <div className="flex items-center mb-4">
                      <span className="mr-2 text-red-500">📊</span>
                      <h3 className="font-bold text-gray-900">
                        Safety Metrics
                      </h3>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <div className="text-sm text-gray-600">
                          Road Condition
                        </div>
                        <div className="font-bold text-lg">
                          {selectedArea.roadCondition || "Fair"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">
                          Pedestrian Activity
                        </div>
                        <div className="font-bold text-lg">
                          {selectedArea.pedestrianActivity || "Medium"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">
                          Public Transport
                        </div>
                        <div className="font-bold text-lg">
                          {selectedArea.publicTransportAccess || "Fair"}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                    <div className="flex items-center mb-4">
                      <span className="mr-2 text-blue-500">🌦️</span>
                      <h3 className="font-bold text-gray-900">
                        Weather Conditions
                      </h3>
                    </div>
                    {selectedArea.currentWeather ? (
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Temperature</span>
                          <span className="font-bold">
                            {selectedArea.currentWeather.temperature}°C
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Condition</span>
                          <span className="font-bold">
                            {selectedArea.currentWeather.condition}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Visibility</span>
                          <span className="font-bold">
                            {selectedArea.currentWeather.visibility}m
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Precipitation</span>
                          <span className="font-bold">
                            {selectedArea.currentWeather.precipitation}%
                          </span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-500">
                        Weather data not available
                      </p>
                    )}
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                    <div className="flex items-center mb-4">
                      <span className="mr-2 text-green-500">📞</span>
                      <h3 className="font-bold text-gray-900">
                        Emergency Contacts
                      </h3>
                    </div>
                    {selectedArea.emergencyContacts ? (
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                          <span>Police</span>
                          <span className="font-bold">
                            {selectedArea.emergencyContacts.police || "999"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                          <span>Ambulance</span>
                          <span className="font-bold">
                            {selectedArea.emergencyContacts.ambulance || "911"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                          <span>Fire</span>
                          <span className="font-bold">
                            {selectedArea.emergencyContacts.fire || "911"}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="text-gray-700">Police: 999</div>
                        <div className="text-gray-700">Ambulance: 911</div>
                        <div className="text-gray-700">Fire: 911</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* AI Recommendations */}
                <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl shadow-lg p-6 border border-green-200">
                  <div className="flex items-center mb-6">
                    <span className="mr-2 text-green-600 text-2xl">🤖</span>
                    <h3 className="text-xl font-bold text-gray-900">
                      Safety Recommendations
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {selectedArea.recommendations &&
                    selectedArea.recommendations.length > 0 ? (
                      selectedArea.recommendations.map((rec, index) => (
                        <div
                          key={index}
                          className="flex items-start p-4 bg-white rounded-lg shadow-sm"
                        >
                          <span className="mr-3 mt-0.5 flex-shrink-0">✅</span>
                          <span className="text-gray-800">{rec}</span>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 bg-white rounded-lg">
                        <p className="text-gray-600">
                          No specific recommendations generated
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* More AI-Generated Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Common Causes */}
                  <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                    <div className="flex items-center mb-4">
                      <span className="mr-2 text-red-500">🚨</span>
                      <h3 className="font-bold text-gray-900">
                        Common Accident Causes
                      </h3>
                    </div>
                    <div className="space-y-3">
                      {selectedArea.commonCauses &&
                      selectedArea.commonCauses.length > 0 ? (
                        selectedArea.commonCauses.map((cause, index) => (
                          <div
                            key={index}
                            className="flex items-center p-3 bg-red-50 rounded-lg"
                          >
                            <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                            <span className="text-gray-800">{cause}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500">No causes specified</p>
                      )}
                    </div>
                  </div>

                  {/* Landmarks */}
                  <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                    <div className="flex items-center mb-4">
                      <span className="mr-2 text-blue-500">🏛️</span>
                      <h3 className="font-bold text-gray-900">Key Landmarks</h3>
                    </div>
                    <div className="space-y-3">
                      {selectedArea.landmarks &&
                      selectedArea.landmarks.length > 0 ? (
                        selectedArea.landmarks.map((landmark, index) => (
                          <div
                            key={index}
                            className="flex items-center p-3 bg-blue-50 rounded-lg"
                          >
                            <span className="mr-2">📍</span>
                            <span>{landmark}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500">No landmarks specified</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Peak Hours */}
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
                  <div className="flex items-center mb-4">
                    <span className="mr-2 text-orange-500">🕐</span>
                    <h3 className="font-bold text-gray-900">
                      Peak Traffic Hours
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {selectedArea.peakHours &&
                    selectedArea.peakHours.length > 0 ? (
                      selectedArea.peakHours.map((hour, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-orange-50 rounded-lg"
                        >
                          <span className="font-medium text-gray-900">
                            {hour}
                          </span>
                          <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                            Avoid Travel
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-gray-600">
                          Typical peak: 8-10 AM & 5-7 PM
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Special Notes */}
                {selectedArea.specialNotes && (
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl shadow-lg p-6 border border-purple-200">
                    <div className="flex items-center mb-4">
                      <span className="mr-2 text-purple-600">💡</span>
                      <h3 className="text-xl font-bold text-gray-900">
                        AI Special Notes
                      </h3>
                    </div>
                    <div className="p-4 bg-white rounded-lg">
                      <p className="text-gray-800">
                        {selectedArea.specialNotes}
                      </p>
                    </div>
                  </div>
                )}

                {/* Disclaimer */}
                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg">
                  <div className="flex">
                    <span className="mr-3 flex-shrink-0">ℹ️</span>
                    <div>
                      <p className="text-yellow-800">
                        <strong>Disclaimer:</strong> This report is generated by
                        SafeDrive AI to provide guidance and risk awareness for
                        the selected location. Data and recommendations are
                        informational — always obey local traffic laws and use
                        your own judgment.
                      </p>
                      <p className="text-yellow-700 text-sm mt-2">
                        🚦 Powered by SafeDrive AI • Real-time location reports
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Empty State */
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-200">
                <div className="w-24 h-24 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">🚦</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  SafeDrive AI — Road Risk Insights
                </h3>
                <p className="text-gray-600 max-w-md mx-auto mb-8">
                  Enter any road, street, or location worldwide. SafeDrive AI
                  will generate practical safety analysis, traffic patterns, and
                  driving recommendations in real-time.
                </p>
                <div className="flex items-center justify-center space-x-6 text-gray-500">
                  <div className="flex flex-col items-center">
                    <span className="text-2xl mb-2">⚡</span>
                    <span className="text-sm">Real-time</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl mb-2">🌎</span>
                    <span className="text-sm">Global</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl mb-2">🤖</span>
                    <span className="text-sm">safeDrive Insights</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl mb-2">📊</span>
                    <span className="text-sm">Complete Data</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-purple-800 to-blue-800 text-white mt-16 rounded-2xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h4 className="text-lg font-bold mb-4">🤖 AI Road Analyzer</h4>
                <p className="text-purple-200 text-sm">
                  Real-time road safety analysis and risk insights. Use
                  SafeDrive AI to make smarter driving decisions and reduce risk
                  on the road.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">Powered By</h4>
                <div className="space-y-2 text-sm text-purple-200">
                  <div className="flex items-center">
                    <span className="mr-2">⚡</span>
                    SafeDrive AI Engine
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2">🌍</span>
                    Real-time Location Insights
                  </div>
                  <div className="flex items-center">
                    <span className="mr-2">🤖</span>
                    Predictive Safety Models
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">Features</h4>
                <div className="text-sm text-purple-200">
                  <p>• Real-time safety reports</p>
                  <p>• Location-based recommendations</p>
                  <p>• Peak-hour & traffic insights</p>
                  <p>• Emergency contacts & guidance</p>
                </div>
              </div>
            </div>
            <div className="border-t border-purple-700 mt-8 pt-6 text-center">
              {/* <p className="text-purple-300">
                © {new Date().getFullYear()} AI Road Safety Analyzer. All
                analysis generated by DeepSeek AI.
              </p> */}
              <p className="text-purple-400 text-sm mt-2">
                🚦 Real-time insights • 🚗 Safer driving • 🌎 Global coverage
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default RoadAnalysis;
