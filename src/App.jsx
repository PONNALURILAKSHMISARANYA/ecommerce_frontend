import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Computers from "./components/Computers";
import Mobiles from "./components/Mobiles";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/computers" element={<Computers />} />
        <Route path="/mobiles" element={<Mobiles />} />
      </Routes>
    </Router>
  );
}

export default App;
