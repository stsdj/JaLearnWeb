import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useNavigation,
  useLocation,
} from "react-router";

import type { Route } from "./+types/root";
import "./styles/app.css";
import LoadingBar, { type LoadingBarRef } from "react-top-loading-bar";
import { useLoadingStore } from "./store/use-loading-store";
import { useEffect, useRef } from "react";
import Loading from "./components/loading";
import { AppSidebar } from "./components/app-sidebar";
import { GlobalSelectLevel } from "./components/selectLevel/components/globalSelectLevel";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "./components/ui/sidebar";
import { Separator } from "./components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./components/ui/breadcrumb";
import { useLoginStore } from "./store/useLoginStore";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const level = useLoginStore((state) => state.user?.level);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 border-b px-4">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="mr-2 h-4" />
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem className="hidden md:block">
                    <BreadcrumbLink href="/">JaLearn</BreadcrumbLink>
                  </BreadcrumbItem>
                  {location.pathname !== "/" && (
                    <>
                      <BreadcrumbSeparator className="hidden md:block" />
                      <BreadcrumbItem>
                        <BreadcrumbPage>
                          {/* 简单的路径名称映射，后续可以拆分为独立组件 */}
                          {location.pathname.split("/").filter(Boolean).pop() ||
                            "Page"}
                        </BreadcrumbPage>
                      </BreadcrumbItem>
                    </>
                  )}
                </BreadcrumbList>
              </Breadcrumb>
            </header>
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
              {children}
            </div>
          </SidebarInset>
        </SidebarProvider>
        <LoadingUI />
        {
          level === "" && <GlobalSelectLevel />
        }
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}

function LoadingUI() {
  const loadingBarRef = useRef<LoadingBarRef>(null);
  const isFetching = useLoadingStore((state) => state.isFetching);
  const isLoading = useLoadingStore((state) => state.isLoading);
  const navigation = useNavigation();
  // 处理 API 和 路由加载状态

  useEffect(() => {
    // 只要是在请求(isFetching) 或者 路由加载，进度条就跑
    if (isFetching || navigation.state === "loading") {
      loadingBarRef.current?.continuousStart();
    } else {
      loadingBarRef.current?.complete();
    }
  }, [isFetching, navigation.state]);

  return (
    <>
      <LoadingBar
        color="#3b82f6"
        ref={loadingBarRef}
        height={3}
        waitingTime={400}
      />
      {isLoading && <Loading />}
    </>
  );
}
