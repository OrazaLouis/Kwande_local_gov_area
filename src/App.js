import { useEffect, useState } from 'react';
import './App.css';
import Header from './components/header.jsx';
import Footer from './components/footer.jsx';
import Markets from './components/Markets.jsx';
import Navigation from './components/Navigation.jsx';
import PastChairmenAndReps from './components/past_chairmen_reps.jsx';
import Tourism from './components/Tourism.jsx';
import TraditionalRulers from './components/TraditionalRulers.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState(window.location.hash.slice(1));

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash.slice(1));
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <>
      <Navigation />
      {currentPage === 'markets' ? (
        <Markets />
      ) : currentPage === 'traditional-rulers' ? (
        <TraditionalRulers />
      ) : currentPage === 'past-chairmen' ? (
        <PastChairmenAndReps />
      ) : currentPage === 'tourism' ? (
        <Tourism />
      ) : (
        <Header />
      )}
      <Footer />
    </>
  );
}

export default App;
