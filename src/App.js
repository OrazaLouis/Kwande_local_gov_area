import { useEffect, useState } from 'react';
import './App.css';
import Header from './components/header.jsx';
import Footer from './components/footer.jsx';
import Markets from './components/Markets.jsx';
import Navigation from './components/Navigation.jsx';
import PastChairmenAndReps from './components/past_chairmen_reps.jsx';
import Tourism from './components/Tourism.jsx';
import TraditionalRulers from './components/TraditionalRulers.jsx';
import ReportIssue from './components/ReportIssue.jsx';
import PeopleArtAndCulture from './components/peopleArtAndCulture.jsx';

function App() {
  const getCurrentPage = () => {
    const hashPage = window.location.hash.slice(1);
    if (hashPage) return hashPage;

    const pathPage = window.location.pathname.split('/').filter(Boolean).pop();
    return pathPage || 'home';
  };

  const [currentPage, setCurrentPage] = useState(getCurrentPage);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getCurrentPage());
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
      ) : currentPage === 'people-culture' ? (
        <PeopleArtAndCulture />
      ) : currentPage === 'contact' ? (
        <ReportIssue />
      ) : currentPage === 'political-appointees' || currentPage === 'political-appointees.html' ? (
        null
      ) : (
        <Header />
      )}
      <Footer />
    </>
  );
}

export default App;
