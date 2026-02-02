import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./home"
import Cats from "./Cats"
import Cute from "./cute"
import Pink from "./pink"
function App() {
return (
<BrowserRouter>
<nav style={{ padding: "15px", background: "#f0f0f0" }}>
<Link to="/" style={{ marginRight: "15px" }}>Home</Link>
<Link to="/cute" style={{ marginRight: "15px" }}>Cute</Link>
<Link to="/cats" style={{ marginRight: "15px" }}>Cats</Link>
<Link to="/pink">Pink</Link>
</nav>

<Routes>
<Route path="/" element={<Home />} />
<Route path="/cute" element={<Cute />} />
<Route path="/cats" element={<Cats />} />
<Route path="/pink" element={<Pink />} />
</Routes>
</BrowserRouter>
)
}

export default App;