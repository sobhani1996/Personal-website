import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense, useEffect } from "react";
import Home from "@/pages/Home"; // Keep Home eagerly loaded for fast LCP
import WhatsAppButton from "@/components/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent";
import { Route, Router as WouterRouter, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { SHOW_CLIENT_BRIEF, SHOW_FREELANCE_OFFER } from "./content/visibility";
import { ThemeProvider } from "./contexts/ThemeContext";
import { applyHead } from "./seo/head";
import { headForPath, headForPage, NOT_FOUND_SEO } from "./seo/pages";

const About = lazy(() => import("@/pages/About"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const Contact = lazy(() => import("@/pages/Contact"));
const CV = lazy(() => import("@/pages/CV"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const Portfolio = lazy(() => import("@/pages/Portfolio"));
const PrivacyPolicy = lazy(() => import("@/pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("@/pages/TermsOfService"));
const Storytelling = lazy(() => import("@/pages/Storytelling"));
const BookLanding = lazy(() => import("@/pages/BookLanding"));
const Newsletter = lazy(() => import("@/pages/Newsletter"));

// Pages that sell the freelance offer. While it's switched off they aren't
// loaded at all, so they 404 and their code stays out of the published files.
const offerRoutes = SHOW_FREELANCE_OFFER
  ? [
      { path: "/services", page: lazy(() => import("@/pages/Services")) },
      {
        path: "/google-ads-management",
        page: lazy(() => import("@/pages/GoogleAds")),
      },
      {
        path: "/meta-ads-management",
        page: lazy(() => import("@/pages/MetaAds")),
      },
      {
        path: "/digital-marketing-consultancy",
        page: lazy(() => import("@/pages/Consultancy")),
      },
      { path: "/pricing", page: lazy(() => import("@/pages/Pricing")) },
      {
        path: "/roas-calculator",
        page: lazy(() => import("@/pages/RoasCalculator")),
      },
    ]
  : [];

// The client brief can be switched on by itself (see content/visibility.ts).
const ClientBrief =
  SHOW_FREELANCE_OFFER || SHOW_CLIENT_BRIEF
    ? lazy(() => import("@/pages/ClientBrief"))
    : null;

// Keeps the title, description, canonical and structured data in sync with the
// current page after client-side navigation. Blog posts set their own head.
function SeoManager() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (/^\/blog\/[^/]+\/?$/.test(location)) return;
    applyHead(headForPath(location) ?? headForPage(NOT_FOUND_SEO));
  }, [location]);
  return null;
}

function Routes() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      }
    >
      <Switch>
        <Route path={"/"} component={Home} />
        {offerRoutes.map(r => (
          <Route key={r.path} path={r.path} component={r.page} />
        ))}
        <Route path={"/about"} component={About} />
        <Route path={"/cv"} component={CV} />
        <Route path={"/portfolio"} component={Portfolio} />
        <Route path={"/story"} component={Storytelling} />
        <Route path={"/book"} component={BookLanding} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/newsletter" component={Newsletter} />
        <Route path="/contact" component={Contact} />
        {ClientBrief && <Route path="/brief" component={ClientBrief} />}
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms-of-service" component={TermsOfService} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

type AppProps = {
  /** Set when pre-rendering pages at build time. */
  ssrPath?: string;
};

function App({ ssrPath }: AppProps) {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <WouterRouter ssrPath={ssrPath}>
            <Toaster />
            <WhatsAppButton />
            <CookieConsent />
            <SeoManager />
            <Routes />
          </WouterRouter>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
