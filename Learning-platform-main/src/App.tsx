import React, { useEffect } from "react";
import Header from "./components/layouts/header/Header";
import { NavigationProvider } from "./context/NavigationContext";
import Main from "./components/layouts/main/Main";
import Footer from "./components/layouts/footer/Footer";
import { BrowserRouter as Router, useLocation } from "react-router";
import { TestSubmitProvider } from "./context/TestSubmitContext";
import "./app.css";

const Layout = () => {
  const location = useLocation();
  const noLayoutRoutes = [
    "/signin",
    "/signup",
    "/payment",
    "/user-dashboard",
    "/my-course-detail",
    "/forgot-password",
    "/email-sent",
    "/reset-password",
  ];
  const isAuthPage = noLayoutRoutes.some((route) =>
    location.pathname.startsWith(route)
  );

  // Dev-only: enable autologin via query (?autologin=1) and persist preference
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get('autologin') === '1') {
        localStorage.setItem('devAutoLogin', '1');
        localStorage.setItem('token', 'dev-token');
        url.searchParams.delete('autologin');
        window.history.replaceState({}, '', url.toString());
      }
    } catch (_) {
      // ignore
    }
  }, []);

  return (
    <NavigationProvider>
      {!isAuthPage && <Header />}
      <Main />
      {!isAuthPage && <Footer />}
    </NavigationProvider>
  );
};

const App = () => {
  return (
    <div className="app-wrapper">
      <Router>
        <NavigationProvider>
          <TestSubmitProvider>
            <Layout />
          </TestSubmitProvider>
        </NavigationProvider>
      </Router>
    </div>
  );
};

export default App;
