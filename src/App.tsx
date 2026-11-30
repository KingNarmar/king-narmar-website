import { lazy, Suspense } from "react";
import "./App.css";
import { BackToTopButton } from "./components/BackToTopButton";
import { MinaSystemAccountDeletionPage } from "./pages/MinaSystemAccountDeletionPage";
import { MinaSystemPrivacyPolicyPage } from "./pages/MinaSystemPrivacyPolicyPage";
import { HorusAccountDeletionPage } from "./pages/HorusAccountDeletionPage";
import { HorusAuthResultPage } from "./pages/HorusAuthResultPage";
import { HORUS_AUTH_RESULT_PATH, type AuthResult } from "./features/horus-auth/presentation/authResult";
import { HorusPrivacyPolicyPage } from "./pages/HorusPrivacyPolicyPage";
import { HorusSupportPage } from "./pages/HorusSupportPage";
import { HorusTermsPage } from "./pages/HorusTermsPage";
import { StartProjectPage } from "./pages/StartProjectPage";
import { ContactSection } from "./sections/ContactSection";
import { HeroSection } from "./sections/HeroSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { ServicesSection } from "./sections/ServicesSection";

const ConfirmEmailPage = lazy(() =>
  import("./pages/ConfirmEmailPage").then((module) => ({
    default: module.ConfirmEmailPage,
  })),
);

const ResetPasswordPage = lazy(() =>
  import("./pages/ResetPasswordPage").then((module) => ({
    default: module.ResetPasswordPage,
  })),
);

const HorusConfirmEmailPage = lazy(() =>
  import("./pages/HorusConfirmEmailPage").then((module) => ({
    default: module.HorusConfirmEmailPage,
  })),
);

const HorusResetPasswordPage = lazy(() =>
  import("./pages/HorusResetPasswordPage").then((module) => ({
    default: module.HorusResetPasswordPage,
  })),
);

const HorusInvitationPage = lazy(() =>
  import("./pages/HorusInvitationPage").then((module) => ({
    default: module.HorusInvitationPage,
  })),
);

const MinaSystemPage = lazy(() =>
  import("./pages/MinaSystemExperiencePage").then((module) => ({
    default: module.MinaSystemExperiencePage,
  })),
);

const HorusSystemPage = lazy(() =>
  import("./pages/HorusSystemPage").then((module) => ({
    default: module.HorusSystemPage,
  })),
);

function App({ authResult }: { authResult: AuthResult }) {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

  if (currentPath === "/reset-password") {
    return (
      <Suspense fallback={<PageLoadingFallback />}>
        <ResetPasswordPage />
      </Suspense>
    );
  }

  if (currentPath === "/confirm-email") {
    return (
      <Suspense fallback={<PageLoadingFallback />}>
        <ConfirmEmailPage />
      </Suspense>
    );
  }

  if (
    currentPath === "/horus/confirm" ||
    currentPath === "/horus/confirm-email"
  ) {
    return (
      <Suspense fallback={<PageLoadingFallback />}>
        <HorusConfirmEmailPage />
      </Suspense>
    );
  }

  if (currentPath === "/horus/reset-password") {
    return (
      <Suspense fallback={<PageLoadingFallback />}>
        <HorusResetPasswordPage />
      </Suspense>
    );
  }

  if (currentPath === HORUS_AUTH_RESULT_PATH) {
    return <HorusAuthResultPage outcome={authResult} />;
  }

  if (currentPath === "/horus/account-deletion") {
    return <HorusAccountDeletionPage />;
  }

  if (currentPath === "/horus/privacy-policy") {
    return <HorusPrivacyPolicyPage />;
  }

  if (currentPath === "/horus/terms") {
    return <HorusTermsPage />;
  }

  if (currentPath === "/horus/support") {
    return <HorusSupportPage />;
  }

  if (currentPath === "/horus/invitation") {
    return (
      <Suspense fallback={<PageLoadingFallback />}>
        <HorusInvitationPage />
      </Suspense>
    );
  }

  if (currentPath === "/horus-system") {
    return (
      <Suspense fallback={<PageLoadingFallback />}>
        <HorusSystemPage />
      </Suspense>
    );
  }

  if (currentPath === "/mina-system") {
    return (
      <Suspense fallback={<PageLoadingFallback />}>
        <MinaSystemPage />
      </Suspense>
    );
  }

  if (currentPath === "/mina-system/privacy-policy") {
    return <MinaSystemPrivacyPolicyPage />;
  }

  if (currentPath === "/mina-system/account-deletion") {
    return <MinaSystemAccountDeletionPage />;
  }

  if (currentPath === "/start-project") {
    return <StartProjectPage />;
  }

  return (
    <>
      <main className="app-shell">
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <BackToTopButton />
    </>
  );
}

function PageLoadingFallback() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#050812",
        color: "#f8fafc",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      Loading...
    </main>
  );
}

export default App;
