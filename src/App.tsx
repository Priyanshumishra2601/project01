import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import SocialProof from './components/SocialProof/SocialProof';
import Services from './components/Services/Services';
import Highlights from './components/Highlights/Highlights';
import Contact from './components/Contact/Contact';
import { useHorizontalScroll } from './hooks/useHorizontalScroll';
import { Toaster } from 'react-hot-toast';
import './index.css';

function App() {
  const scrollContainerRef = useHorizontalScroll();

  return (
    <div className="flex flex-col">
      {/* Toast Container */}
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        toastOptions={{
          // Default options
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
            fontSize: '16px',
            fontFamily: 'Instrument Sans, sans-serif',
            padding: '16px',
            borderRadius: '8px',
          },
          // Success toast
          success: {
            duration: 5000,
            style: {
              background: '#10b981',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#10b981',
            },
          },
          // Error toast
          error: {
            duration: 4000,
            style: {
              background: '#ef4444',
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#ef4444',
            },
          },
          // Loading toast
          loading: {
            style: {
              background: '#3b82f6',
            },
          },
        }}
      />
      
      <div className="w-full">
        <Header />
        {/* Desktop: Horizontal scroll container */}
        <div
          ref={scrollContainerRef}
          style={{
            backgroundImage: 'url(https://d1rfnlu736lxx1.cloudfront.net/vernan-films/GrainBG.svg)',
            backgroundSize: 'cover',
          }}
          className="xl:relative xl:w-full xl:h-screen xl:overflow-x-auto xl:overflow-y-hidden scrollbar-hide"
        >
          {/* Mobile: Vertical stack, Desktop: Horizontal layout */}
          <div className="relative z-10 xl:w-max xl:h-full">
            <div className="flex flex-col xl:flex-row xl:w-max xl:h-full relative z-30">
              <Hero />
              <About />
              <SocialProof />
              <Services />
              <Highlights />
              <Contact />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
