import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// Public Pages
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Programs from './pages/Programs.jsx';
import Teachers from './pages/Teachers.jsx';
import TeacherProfile from './pages/TeacherProfile.jsx';
import News from './pages/News.jsx';
import NewsArticle from './pages/NewsArticle.jsx';
import Gallery from './pages/Gallery.jsx';
import Admissions from './pages/Admissions.jsx';
import Contact from './pages/Contact.jsx';
import Events from './pages/Events.jsx';
import NotFound from './pages/NotFound.jsx';

// Admin
import AdminLogin from './admin/AdminLogin.jsx';
import AdminLayout from './admin/AdminLayout.jsx';
import AdminDashboard from './admin/AdminDashboard.jsx';
import ManageHome from './admin/pages/ManageHome.jsx';
import ManageAbout from './admin/pages/ManageAbout.jsx';
import ManagePrograms from './admin/pages/ManagePrograms.jsx';
import ManageTeachers from './admin/pages/ManageTeachers.jsx';
import ManagePrincipal from './admin/pages/ManagePrincipal.jsx';
import ManageNews from './admin/pages/ManageNews.jsx';
import ManageGallery from './admin/pages/ManageGallery.jsx';
import ManageEvents from './admin/pages/ManageEvents.jsx';
import ManageAdmissions from './admin/pages/ManageAdmissions.jsx';
import ManageContact from './admin/pages/ManageContact.jsx';
import ManageHeroSliders from './admin/pages/ManageHeroSliders.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
        <Routes>
          {/* Public Site */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/teachers/:slug" element={<TeacherProfile />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsArticle />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/events" element={<Events />} />
          </Route>

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Panel (protected) */}
          <Route path="/admin" element={
            <ProtectedRoute><AdminLayout /></ProtectedRoute>
          }>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="home" element={<ManageHome />} />
            <Route path="about" element={<ManageAbout />} />
            <Route path="programs" element={<ManagePrograms />} />
            <Route path="teachers" element={<ManageTeachers />} />
            <Route path="principal" element={<ManagePrincipal />} />
            <Route path="news" element={<ManageNews />} />
            <Route path="gallery" element={<ManageGallery />} />
            <Route path="events" element={<ManageEvents />} />
            <Route path="admissions" element={<ManageAdmissions />} />
            <Route path="contact" element={<ManageContact />} />
            <Route path="sliders" element={<ManageHeroSliders />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
