import { BrowserRouter, Routes, Route } from "react-router-dom";
import SiteLayout from "./layouts/SiteLayout";
import AdminLayout from "./layouts/AdminLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Divisions from "./pages/Divisions";
import DivisionDetail from "./pages/DivisionDetail";
import Clients from "./pages/Clients";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminProjectsList from "./pages/admin/AdminProjectsList";
import AdminProjectForm from "./pages/admin/AdminProjectForm";
import AdminNewsList from "./pages/admin/AdminNewsList";
import AdminNewsForm from "./pages/admin/AdminNewsForm";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/divisions" element={<Divisions />} />
          <Route path="/divisions/:slug" element={<DivisionDetail />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:slug" element={<NewsDetail />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/*" element={<AdminLayout />}>
          <Route path="projects" element={<AdminProjectsList />} />
          <Route path="projects/new" element={<AdminProjectForm mode="create" />} />
          <Route path="projects/:id/edit" element={<AdminProjectForm mode="edit" />} />
          <Route path="news" element={<AdminNewsList />} />
          <Route path="news/new" element={<AdminNewsForm mode="create" />} />
          <Route path="news/:id/edit" element={<AdminNewsForm mode="edit" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
