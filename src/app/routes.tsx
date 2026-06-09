import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./pages/HomePage";
import { DashboardPage } from "./pages/DashboardPage";
import { HistoryPage } from "./pages/HistoryPage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { AnalysisResultPage } from "./pages/AnalysisResultPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "dashboard", Component: DashboardPage },
      { path: "history", Component: HistoryPage },
      { path: "login", Component: LoginPage },
      { path: "register", Component: RegisterPage },
      { path: "analysis/:id", Component: AnalysisResultPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
