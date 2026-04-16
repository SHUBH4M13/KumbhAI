import HeroSection from "./Components/HeroSection"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Report from "./Components/Report.jsx"
import Find from "./Components/Find.jsx"


function App() {

  return (
    <Router>
      <div className="bg-background text-text-primary min-h-screen">
        
        <Routes>
          <Route path="/" element={<HeroSection />} />
          <Route path="/lost" element={<Report />} />
          <Route path="/find" element={<Find />} />
        </Routes>

      </div>
    </Router>
  )
}

export default App