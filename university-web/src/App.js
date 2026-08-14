// valid jsx
//function App() {
//  const universityName= "University Hub";
//
//  return (
//    <div className="main-container">
//      <h1>Welcome to {universityName}</h1>
//      <p>Manage your academic life.</p>
//    </div>
//  );
//}

//export default App;
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import CourseDetails from './components/CourseDetails';
import StudentsPage from './components/StudentsPage';
import CoursePage from './components/CoursePage';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/navbar';
import Login from './components/Login';

function App() {
  return (
    <div className="p-4">
      {/* Navigation
      <nav>
        <Link to="/">Home</Link>
        <Link to="/students">Students</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/about">About</Link>
      </nav> */}
      <NavBar />
      <Routes>
        {/* Login Page */}
        <Route path="/login" element={<Login />} />
        {/* Home Page */}
        <Route path="/" element={<Home />} />
        <Route path="/contacts" element={<Contact />} />
        {/* Students Page */}
        <Route path="/students" element={
                <StudentsPage />
              } />
        {/* Courses Page */}
        <Route path="/courses" element={
                <CoursePage />
          } />
          <Route path="/courses/:id" element={<CourseDetails />} />
        {/* About Page */}
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;
