import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import StudentsPage from './components/StudentsPage';
import HostCompaniesPage from './components/HostCompaniesPage';
import PartnersPage from './components/PartnersPage';
import TeachersPage from './components/TeachersPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import { ViewState } from './types';

function App() {
  const [view, setView] = useState<ViewState>(ViewState.LANDING);

  const navigateTo = (newView: ViewState) => {
    setView(newView);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen">
      {view === ViewState.LANDING && (
        <LandingPage onNavigate={navigateTo} />
      )}
      {view === ViewState.STUDENTS && (
        <StudentsPage onNavigate={navigateTo} />
      )}
      {view === ViewState.HOST_COMPANIES && (
        <HostCompaniesPage onNavigate={navigateTo} />
      )}
      {view === ViewState.PARTNERS && (
        <PartnersPage onNavigate={navigateTo} />
      )}
      {view === ViewState.TEACHERS && (
        <TeachersPage onNavigate={navigateTo} />
      )}
      {view === ViewState.ABOUT && (
        <AboutPage onNavigate={navigateTo} />
      )}
      {view === ViewState.CONTACT && (
        <ContactPage onNavigate={navigateTo} />
      )}
    </div>
  );
}

export default App;