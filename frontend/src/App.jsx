import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import StudentBookingPage from './pages/StudentBookingPage';
import TutorRegistrationPage from './pages/TutorRegistrationPage';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/book-tutor" element={<StudentBookingPage />} />
          <Route path="/register-tutor" element={<TutorRegistrationPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
