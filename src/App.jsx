import BrandHeader from "./components/BrandHeader";
import PerfumeShowcase from "./components/PerfumeShowcase";
import SocialLinks from "./components/SocialLinks";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="min-h-screen bg-background px-5 py-12">
      <div className="mx-auto max-w-md">
        <BrandHeader />
        <PerfumeShowcase />
        <SocialLinks />
        <Footer />
      </div>
    </main>
  );
}

export default App;
