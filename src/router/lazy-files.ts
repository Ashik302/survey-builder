import { lazy } from "react";

export const SurveyBuilderLazy = lazy(
  () => import("../pages/admin/survey/builder")
);

export const SurveyAnalyticsLazy = lazy(
  () => import("../pages/admin/survey/[id]/analytics")
);

export const AdminSurveysLazy = lazy(
  () => import("../pages/admin/survey")
);

export const SurveyLazy = lazy(
  () => import("../pages/survey/[id]")
);

export const HomeLazy = lazy(
  () => import("../pages/home")
);

export const LoginLazy = lazy(
  () => import("../pages/auth/login")
);

export const RegisterLazy = lazy(
  () => import("../pages/auth/register")
);

export const VerifyEmail = lazy(
  () => import("../pages/auth/verify-email")
)

export const CompleteSurveyLazy = lazy(
  () => import("../pages/admin/survey/builder/[id]")
)