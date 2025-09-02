import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Links from "./pages/Links";
import Clients from "./pages/Clients";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Nav from "./components/Nav";
import ClientDetail from "./pages/ClientDetail";
import { Navigate } from "react-router";

function App() {
  return (
    <>
      <Nav />
      <Routes>
        {/* Routes go here */}
        <Route path="/" element={<Home />} />
        <Route path="/links" element={<Links />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/clients/:id" element={<ClientDetail />} />
      </Routes>
    </>
  );
}

export default App;
