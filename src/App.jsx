import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Footer from "./Component/Footer";
import Home from "./Component/Home";
import Navbar from "./Component/Navbar";
import RealTimeAlert from "./Component/RealTimeAleart";
import RiskZone from "./Component/RishZone";
import RoadAnalysis from "./Component/RoadAnalysis";
function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/roadanalysis" element={<RoadAnalysis />} />
          <Route path="/rishzone" element={<RiskZone />} />
          <Route path="/live-alerts" element={<RealTimeAlert />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
