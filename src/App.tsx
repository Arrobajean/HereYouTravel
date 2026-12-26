import { HelmetProvider } from "react-helmet-async";
import { createBrowserRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from "react-router-dom";
import DemoNotice from "@/components/DemoNotice";
import Footer from "@/components/layout/Footer";
import Navigation from "@/components/layout/Navigation";
import Notice from "@/pages/legal/Notice";
import AboutUs from "@/pages/site/about/pages/AboutUs";
import Blog from "@/pages/site/blog/pages/Blog";
import BlogPost from "@/pages/site/blog/pages/BlogPost";
import Contact from "@/pages/site/contact/pages/Contact";
import DestinationDetail from "@/pages/site/destinations/pages/DestinationDetail";
import Destinations from "@/pages/site/destinations/pages/Destinations";
import ExperienceDetail from "@/pages/site/experiences/pages/ExperienceDetail";
import Experiences from "@/pages/site/experiences/pages/Experiences";
import Home from "@/pages/site/home/pages/Home";
import NotFound from "@/pages/site/not-found/pages/NotFound";
import { useArrivals } from "@/hooks/useArrivals";

const Layout = () => {
  useArrivals();
  return (
    <>
      <Navigation />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
      <DemoNotice />
      <ScrollRestoration />
    </>
  );
};

/** Direcciones antiguas que siguen enlazadas fuera. */
const redirects = [
  ["paquetes", "/destinos"],
  ["destinos/punta-cana", "/destinos/republica-dominicana"],
  ["destinos/dubai", "/experiencias/viajes-de-lujo"],
  ["aviso-legal", "/aviso"],
  ["politica-privacidad", "/aviso"],
  ["politica-cookies", "/aviso"],
];

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "nosotros", element: <AboutUs /> },
      { path: "destinos", element: <Destinations /> },
      { path: "destinos/:slug", element: <DestinationDetail /> },
      { path: "experiencias", element: <Experiences /> },
      { path: "experiencias/:slug", element: <ExperienceDetail /> },
      { path: "contacto", element: <Contact /> },
      { path: "blog", element: <Blog /> },
      { path: "blog/:slug", element: <BlogPost /> },
      { path: "aviso", element: <Notice /> },
      ...redirects.map(([path, to]) => ({ path, element: <Navigate to={to} replace /> })),
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return (
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  );
}
