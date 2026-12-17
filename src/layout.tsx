import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { RouteScrollManager } from './components/common/RouteScrollManager';
import { StudioFooter } from './components/StudioFooter';
import { StudioHeader } from './components/StudioHeader';

export function Layout() {
  return (
    <>
      <RouteScrollManager />
      <a
        href="#main"
        className="sr-only rounded-full bg-ice px-4 py-2 text-sm font-semibold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]"
      >
        Skip to content
      </a>
      <StudioHeader />
      <main id="main" tabIndex={-1}>
        <Suspense
          fallback={<div className="min-h-[60vh] bg-ink" aria-hidden="true" />}
        >
          <Outlet />
        </Suspense>
      </main>
      <StudioFooter />
    </>
  );
}