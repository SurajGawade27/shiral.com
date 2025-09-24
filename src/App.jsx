import React from "react";
import { Routes, Route } from "react-router-dom";

// Import Layout Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdminLayout from "./components/AdminLayout";

// Import Frontend Page Components
import Home from "./pages/Home";
import About from "./pages/About";
import Departments from "./pages/Departments";
import News from "./pages/News";
import Contact from "./pages/Contact";
import NewsDetailPage from "./pages/NewsDetailPage";

// Import Admin Page Components
import Dashboard from "./pages/admin/Dashboard";
import ManageNews from "./pages/admin/ManageNews";

/**
 * The main App component acts as a top-level router to delegate
 * between the frontend and admin sections of the website.
 */
function App() {
  return (
    <Routes>
      {/* Route for all frontend pages */}
      <Route path="/*" element={<FrontendRoutes />} />

      {/* Route for all admin panel pages */}
      <Route path="/admin/*" element={<AdminRoutes />} />
    </Routes>
  );
}

/**
 * A dedicated component to handle the layout and routing for the
 * public-facing website. It includes the Header and Footer.
 */
const FrontendRoutes = () => (
  <div className="flex flex-col min-h-screen bg-gray-50">
    <Header />
    <main className="flex-grow">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:id" element={<NewsDetailPage />} />
        <Route path="/contact" element={<Contact />} />
        {/* You can add a 404 Not Found route here if needed */}
      </Routes>
    </main>
    <Footer />
  </div>
);

/**
 * A dedicated component to handle the layout and routing for the
 * admin panel. It uses the AdminLayout which contains the sidebar.
 */
const AdminRoutes = () => (
  <Routes>
    <Route element={<AdminLayout />}>
      {/* The child routes will be rendered in the <Outlet /> of AdminLayout */}
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="news" element={<ManageNews />} />
      {/* Add routes for other admin pages here, e.g., /admin/departments */}
    </Route>
  </Routes>
);

export default App;
