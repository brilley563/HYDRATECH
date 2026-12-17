import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';
import { Layout } from "./layout";

const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const Work = lazy(() => import('./pages/Work'));
const WorkDetail = lazy(() => import('./pages/WorkDetail'));
const About = lazy(() => import('./pages/About'));
const Insights = lazy(() => import('./pages/Insights'));
const InsightDetail = lazy(() => import('./pages/InsightDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const Documentation = lazy(() => import('./pages/Documentation'));
const Shop = lazy(() => import('./pages/Shop'));
const NotFound = lazy(() => import('./pages/NotFound'));

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <Services /> },
      { path: 'work', element: <Work /> },
      { path: 'work/:slug', element: <WorkDetail /> },
      { path: 'about', element: <About /> },
      { path: 'insights', element: <Insights /> },
      { path: 'insights/:slug', element: <InsightDetail /> },
      { path: 'contact', element: <Contact /> },
      { path: 'documentation', element: <Documentation /> },
      { path: 'shop', element: <Shop /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];