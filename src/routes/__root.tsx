import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-display">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Route not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you requested does not exist in this build.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-medium text-primary-foreground"
            style={{ background: "var(--gradient-brand)" }}
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">This page failed to load</h1>
        <p className="mt-2 text-sm text-muted-foreground">An unexpected error occurred. Retry or return home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full px-5 py-2 text-sm font-medium text-primary-foreground"
            style={{ background: "var(--gradient-brand)" }}
          >
            Try again
          </button>
          <a href="/" className="rounded-full border hairline px-5 py-2 text-sm font-medium">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Neumosoft — The complete software suite" },
      { name: "description", content: "Neumosoft is an engineering studio building B2B and B2C SaaS platforms with tailored architecture, responsive design, and enterprise-grade infrastructure." },
      { name: "author", content: "Neumosoft" },
      { name: "theme-color", content: "#0a0f1f" },
      { property: "og:title", content: "Neumosoft — The complete software suite" },
      { property: "og:description", content: "Neumosoft is an engineering studio building B2B and B2C SaaS platforms with tailored architecture, responsive design, and enterprise-grade infrastructure." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Neumosoft" },
      { name: "twitter:title", content: "Neumosoft — The complete software suite" },
      { name: "twitter:description", content: "Neumosoft is an engineering studio building B2B and B2C SaaS platforms with tailored architecture, responsive design, and enterprise-grade infrastructure." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0370ed7a-4222-4e31-8029-01d4efd08183/id-preview-235343b5--332935a1-09a2-4865-8301-b8c884c53d1d.lovable.app-1782791662304.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0370ed7a-4222-4e31-8029-01d4efd08183/id-preview-235343b5--332935a1-09a2-4865-8301-b8c884c53d1d.lovable.app-1782791662304.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <Outlet />
      <Footer />
    </QueryClientProvider>
  );
}
