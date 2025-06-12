import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes as RouterRoutes } from 'react-router-dom'

// Lazy load components
const Dashboard = lazy(() => import('@/pages/dashboard').then(module => ({ default: module.Dashboard })))
const Surveys = lazy(() => import('@/pages/surveys').then(module => ({ default: module.Surveys })))
const SurveyEditor = lazy(() => import('@/pages/survey-editor').then(module => ({ default: module.SurveyEditor })))
const Triggers = lazy(() => import('@/pages/triggers').then(module => ({ default: module.Triggers })))
const Cases = lazy(() => import('@/pages/cases').then(module => ({ default: module.Cases })))
const Admin = lazy(() => import('@/pages/admin').then(module => ({ default: module.Admin })))

// Loading fallback component
const LoadingFallback = () => (
    <div className='flex items-center justify-center h-screen'>
        <div className='text-lg font-medium'>Loading...</div>
    </div>
)

export function Routes() {
    return (
        <>
            <Suspense fallback={<LoadingFallback />}>
                <RouterRoutes>
                    <Route path='/' element={<Dashboard />} />
                    <Route path='/surveys' element={<Surveys />} />
                    <Route path='/surveys/new' element={<SurveyEditor />} />
                    <Route path='/surveys/:id' element={<SurveyEditor />} />
                    <Route path='/triggers' element={<Triggers />} />
                    <Route path='/cases' element={<Cases />} />
                    <Route path='/admin' element={<Admin />} />
                    <Route path='*' element={<Navigate to='/' replace />} />
                </RouterRoutes>
            </Suspense>
        </>
    )
}
