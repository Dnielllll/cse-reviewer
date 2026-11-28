import { Routes, Route, Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'

// Public Pages
import LandingPage from './pages/LandingPage'
import ReviewerSelection from './pages/ReviewerSelection'
import LevelSelection from './pages/LevelSelection'
import SubjectSelection from './pages/SubjectSelection'
import ExamInstructions from './pages/ExamInstructions'
import ExamInterface from './pages/ExamInterface'
import ExamResults from './pages/ExamResults'
import AnswerReview from './pages/AnswerReview'
import ExamHistory from './pages/ExamHistory'
import PracticeMode from './pages/PracticeMode'
import AllQuestionsMode from './pages/AllQuestionsMode'
import AboutPage from './pages/AboutPage'

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminReviewers from './pages/admin/AdminReviewers'
import AdminQuestions from './pages/admin/AdminQuestions'
import AdminConfigs from './pages/admin/AdminConfigs'
import AdminReports from './pages/admin/AdminReports'

import './styles/global.css'

function PublicLayout() {
  return (
    <div className="public-app-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        <Outlet />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Public Routes with Standard Navigation Bar and Footer */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/reviewers" element={<ReviewerSelection />} />
          <Route path="/reviewers/:reviewerId/levels" element={<LevelSelection />} />
          <Route path="/reviewers/:reviewerId/levels/:levelId/subjects" element={<SubjectSelection />} />
          <Route path="/exam/instructions" element={<ExamInstructions />} />
          <Route path="/results/:attemptId" element={<ExamResults />} />
          <Route path="/results/:attemptId/review" element={<AnswerReview />} />
          <Route path="/history" element={<ExamHistory />} />
          <Route path="/practice" element={<PracticeMode />} />
          <Route path="/all-questions" element={<AllQuestionsMode />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>

        {/* Dedicated Fullscreen Focus Mode for Live Examination Runner */}
        <Route path="/exam/:attemptId" element={<ExamInterface />} />

        {/* Administrator Portal */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="reviewers" element={<AdminReviewers />} />
          <Route path="questions" element={<AdminQuestions />} />
          <Route path="configs" element={<AdminConfigs />} />
          <Route path="reports" element={<AdminReports />} />
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<LandingPage />} />
      </Routes>
  )
}
