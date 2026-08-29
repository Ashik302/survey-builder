import { createBrowserRouter } from "react-router-dom";

import {
  HomeLazy,
  SurveyBuilderLazy,
  LoginLazy,
  SurveyLazy,
  SurveyAnalyticsLazy,
  RegisterLazy,
  AdminSurveysLazy,
  VerifyEmail,
  CompleteSurveyLazy,
} from "./lazy-files";
import AdminLayout from "@/layout/admin-layout";


const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLazy />,
  },
  {
    path: "/login",
    element: <LoginLazy />,
  },
  {
    path: "/register",
    element: <RegisterLazy />,
  },
  {
    path: "verify-email",
    element: <VerifyEmail />
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [

      {
        index: true,
        element: <AdminSurveysLazy />,
      },
      {
        path: "surveys/builder",
        element: <SurveyBuilderLazy />,
      },
      {
        path: "surveys/builder/:id",
        element: <CompleteSurveyLazy />,
      },
      {
        path: "surveys/:id/analytics",
        element: <SurveyAnalyticsLazy />,
      },
    ],
  },

  {
    path: "/survey/:id",
    element: <SurveyLazy />,
  },
]);

export default router;