import Home from "../../../pages/home/Home";
import ProtectedRoute from "./ProtectedRoute";
import styles from "./main.module.scss";
import ScrollToTop from "../../ui/scroll-to-top/ScrollToTop";
import About from "../../../pages/about/About";
import { Routes, Route } from "react-router";
import NotFound from "../../../pages/not-found/NotFound";
import AllCourses from "../../../pages/all-courses/AllCourses";
import CourseDetails from "../../../pages/course-datails/CourseDetails";
import { useLocation } from "react-router";
import { useEffect } from "react";
import SignUpWrapper from "../../../pages/login/sing-up/SignUpWrapper";
import SignIn from "../../../pages/login/sign-in/SignIn";
import Cart from "../../../pages/cart-page/Cart";
import ForgotPasswordPage from "../../../pages/password-reset/ForgotPasswordPage";
import EmailSentPage from "../../../pages/password-reset/EmailSentPage";
import ResetPasswordPage from "../../../pages/password-reset/ResetPasswordPage";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import Payment from "../../../pages/payment/Payment";
import UserDashboard from "../../../pages/user-dashboard/UserDashboard";
import MyCourseDetail from "../../../pages/my-course-detail/MyCourseDetail";
import Quiz from "../../../pages/quiz/Quiz";
import { QuizLockdownProvider } from "../../../context/QuizLockDownContext";
import { useState } from "react";
const Main = () => {
  const { pathname } = useLocation();
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <QuizLockdownProvider>
      <div className={styles.main}>
        <Routes>
          <Route path="/signup" element={<SignUpWrapper />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/email-sent" element={<EmailSentPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          {/* Protect home: incognito (no token) -> signin; normal dev run gets auto-token */}
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<AllCourses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          {/* Protected pages */}
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
          <Route path="/user-dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
          <Route path="/my-course-detail/:id" element={<ProtectedRoute><MyCourseDetail /></ProtectedRoute>} />
          <Route path="/user-dashboard/quiz" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ScrollToTop />
        <ToastContainer
          position="top-left"
          autoClose={3000}
          hideProgressBar={true}
          newestOnTop={true}
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </div>
    </QuizLockdownProvider>
  );
};

export default Main;
