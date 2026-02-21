import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import '@/index.css'
import { DashboardPage } from '@/pages/DashboardPage'
import { RealTimePage } from '@/pages/RealTimePage'
import { HeatmapsPage } from '@/pages/HeatmapsPage'
import { RecordingsPage } from '@/pages/RecordingsPage'
import { AudiencePage } from '@/pages/AudiencePage'
import { SettingsPage } from '@/pages/SettingsPage'
import { MyDomains } from '@/pages/MyDomains'
import { CompetitorDomains } from '@/pages/CompetitorDomains'
import { Competitors } from '@/pages/Competitors'
import { SEOCoreStats } from '@/pages/SEOCoreStats'
import { KeywordsSerpAnalytics } from '@/pages/KeywordsSerpAnalytics'
const queryClient = new QueryClient();
const router = createBrowserRouter([
  { path: "/", element: <DashboardPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/real-time", element: <RealTimePage />, errorElement: <RouteErrorBoundary /> },
  { path: "/heatmaps", element: <HeatmapsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/recordings", element: <RecordingsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/audience", element: <AudiencePage />, errorElement: <RouteErrorBoundary /> },
  { path: "/settings", element: <SettingsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/my-domains", element: <MyDomains />, errorElement: <RouteErrorBoundary /> },
  { path: "/competitor-domains", element: <CompetitorDomains />, errorElement: <RouteErrorBoundary /> },
  { path: "/competitors", element: <Competitors />, errorElement: <RouteErrorBoundary /> },
  { path: "/seo-core-stats", element: <SEOCoreStats />, errorElement: <RouteErrorBoundary /> },
  { path: "/keywords-serp-analytics", element: <KeywordsSerpAnalytics />, errorElement: <RouteErrorBoundary /> },
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </QueryClientProvider>
  </StrictMode>,
)