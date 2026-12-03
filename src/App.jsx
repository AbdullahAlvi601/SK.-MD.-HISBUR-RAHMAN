import { createElement, lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
const ProjectDetails = lazy(() => import('./pages/ProjectDetails.jsx'))
const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const SkillsPage = lazy(() => import('./pages/SkillsPage.jsx'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))
const ResearchPage = lazy(() => import('./pages/ResearchPage.jsx'))
const ResearchDetailsPage = lazy(() => import('./pages/ResearchDetailsPage.jsx'))
const ResumeRouteRedirect = lazy(() => import('./pages/ResumeRouteRedirect.jsx'))

function LazyRoute({ Component, ...props }) {
  return <Suspense fallback={<div className="route-loading" role="status">Loading section…</div>}>
    {createElement(Component, props)}
    <span hidden data-route-ready />
  </Suspense>
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<LazyRoute Component={HomePage} />} />
        <Route path="/about" element={<LazyRoute Component={AboutPage} />} />
        <Route path="/skills" element={<LazyRoute Component={SkillsPage} />} />
        <Route path="/projects" element={<LazyRoute Component={ProjectsPage} />} />
        <Route path="/research" element={<LazyRoute Component={ResearchPage} />} />
        <Route path="/contact" element={<LazyRoute Component={ContactPage} />} />
        <Route path="/education" element={<Navigate to="/about#education" replace />} />
        <Route path="/experience" element={<Navigate to="/about#experience" replace />} />
        <Route path="/engineering-lab" element={<Navigate to="/#engineering-lab" replace />} />
        <Route path="/resume" element={<LazyRoute Component={ResumeRouteRedirect} />} />
        <Route path="/projects/:projectId" element={<LazyRoute Component={ProjectDetails} />} />
        <Route path="/research/:researchId" element={<LazyRoute Component={ResearchDetailsPage} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
