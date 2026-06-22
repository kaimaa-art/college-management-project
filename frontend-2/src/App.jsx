import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

import Principal from "./routers/Principal";
import College from "./routers/College";
import Teacher from "./routers/Teacher";
import Student from "./routers/Student";
import Department from "./routers/Department";

import ResultForm from "./routers/ResultForm";
import AddResult from "./routers/AddResult";
import ResultPhoto from "./routers/ResultPhoto";

import FeeChart from "./routers/FeeChart";
import AddFeeChart from "./routers/AddFeeChart";
import FeeChartPhoto from "./routers/FeeChartPhoto";

import EventsOccations from "./routers/EventsOccations";
import SportsOccations from "./routers/SportsOccations";
import FestivalsOccations from "./routers/FestivalsOccations";
import AddOccations from "./routers/AddOccations";
import OccationStatus from "./routers/OccationStatus";

import Quaries from "./routers/Quaries";

import TeacherStatus from "./routers/TeacherStatus";
import StudentStatus from "./routers/StudentStatus";
import DepartmentStatus from "./routers/DepartmentStatus";

import AddStudent from "./routers/AddStudent";
import AddTeacher from "./routers/AddTeacher";
import AddDepartment from "./routers/AddDepartment";
import ForgotPassword from "./components/Forgotpassword";
import AddCollege from "./routers/AddCollege";
import LocationPicker from "./routers/LocationPicker";
import VerifyOtp from "./routers/VerifyOtp";
import ResetPassword from "./routers/ResetPassword";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    children: [
      { index: true, element: <Login /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "verify-otp", element: <VerifyOtp /> },
      { path: "reset-password", element: <ResetPassword /> },

      { path: "dashboard", element: <Dashboard /> },

      { path: "principal", element: <Principal /> },
      { path: "college", element: <College /> },
      { path: "add-college", element: <AddCollege /> },

      { path: "teacher", element: <Teacher /> },
      { path: "teacher/status", element: <TeacherStatus /> },
      { path: "add-teacher", element: <AddTeacher /> },

      { path: "student", element: <Student /> },
      { path: "student/status", element: <StudentStatus /> },
      { path: "add-student", element: <AddStudent /> },

      { path: "departments", element: <Department /> },
      { path: "department/status", element: <DepartmentStatus /> },
      { path: "add-department", element: <AddDepartment /> },

      { path: "result-form", element: <ResultForm /> },
      { path: "add-result", element: <AddResult /> },
      { path: "result-photo", element: <ResultPhoto /> },

      { path: "fee-chart", element: <FeeChart /> },
      { path: "add-fee-chart", element: <AddFeeChart /> },
      { path: "fee-chart-photo", element: <FeeChartPhoto /> },

      { path: "events", element: <EventsOccations /> },
      { path: "sports", element: <SportsOccations /> },
      { path: "festivals", element: <FestivalsOccations /> },
      { path: "add-occasion", element: <AddOccations /> },
      { path: "occation-status", element: <OccationStatus /> },

      { path: "queries", element: <Quaries /> },
      { path: "location", element: <LocationPicker /> },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;