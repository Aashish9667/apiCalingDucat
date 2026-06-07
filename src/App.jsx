import Footer from "./Components/Footer"
import Header from "./Components/Header"
import HeroSection from "./Pages/HeroSection"
import { BrowserRouter,Routes,Route } from "react-router-dom"
export default function App() {
  return (
    <BrowserRouter>
      <Header />
     <Routes>
      <Route path="/" element={<HeroSection />} />
     </Routes>
      <Footer />
    </BrowserRouter>
  )
}
