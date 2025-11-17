import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CourseProvider } from './contexts/CourseContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CourseDetail from './pages/CourseDetail';
import Student from './pages/Student';
import Admin from './pages/Admin';

function App() {
  return (
    <BrowserRouter>
      <CourseProvider>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/student" element={<Student />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
      </CourseProvider>
    </BrowserRouter>
  );
}

export default App;
