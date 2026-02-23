import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import Header from "./components/Header";
import PlayerCardSection from "./components/PlayerCardSection";
import Footer from "./components/Footer";


gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
  return (
    <main>
      <Header />
      <PlayerCardSection />
      <Footer />
    </main>
  )
}

export default App