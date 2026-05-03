import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar';
import Splash from './components/Splash';
import Dashboard from './components/Dashboard';
import ElectionTypes from './components/ElectionTypes';
import Timeline from './components/Timeline';
import StepDetail from './components/StepDetail';
import VotingLocator from './components/VotingLocator';
import QuizHub from './components/QuizHub';
import Glossary from './components/Glossary';

import PartyPowerHub from './components/PartyPowerHub';
import Footer from './components/Footer';

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      {/* Splash — no navbar/footer */}
      <Route path="/" element={<Splash />} />

      {/* All other routes get the full layout */}
      <Route path="/home" element={<Layout><Dashboard /></Layout>} />
      <Route path="/election-types" element={<Layout><ElectionTypes /></Layout>} />
      <Route path="/timeline" element={<Layout><Timeline /></Layout>} />
      <Route path="/step/:id" element={<Layout><StepDetail /></Layout>} />
      <Route path="/locator" element={<Layout><VotingLocator /></Layout>} />
      <Route path="/quiz" element={<Layout><QuizHub /></Layout>} />
      <Route path="/glossary" element={<Layout><Glossary /></Layout>} />

      <Route path="/party-power" element={<Layout><PartyPowerHub /></Layout>} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
