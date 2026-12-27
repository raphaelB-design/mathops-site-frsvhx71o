import { Suspense, lazy } from 'react'
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Layout } from '@/components/Layout'
import { IndexSkeleton } from '@/components/skeletons/IndexSkeleton'
import { SmoothScroll } from '@/components/SmoothScroll'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AuthProvider } from '@/hooks/use-auth'
import { ConsentProvider } from '@/hooks/use-consent'
import { usePageTracking } from '@/hooks/use-page-tracking'
import { useCleanCacheParams } from '@/hooks/use-clean-cache-params'

const retryLazy = (componentImport: () => Promise<any>) =>
  lazy(async () => {
    try {
      const component = await componentImport()
      sessionStorage.removeItem('lazy-reload')
      return component
    } catch (error) {
      if (sessionStorage.getItem('lazy-reload') !== 'true') {
        sessionStorage.setItem('lazy-reload', 'true')
        window.location.reload()
        return new Promise(() => {}) // wait for reload
      }
      throw error
    }
  })

const Index = retryLazy(() => import('@/pages/Index'))
const NotFound = retryLazy(() => import('@/pages/NotFound'))
const Sobre = retryLazy(() => import('@/pages/Sobre'))
const Metodologia = retryLazy(() => import('@/pages/Metodologia'))
const IndustryLayer = retryLazy(() => import('@/pages/IndustryLayer'))
const TermosDeUso = retryLazy(() => import('@/pages/TermosDeUso'))
const PoliticaDePrivacidade = retryLazy(() => import('@/pages/PoliticaDePrivacidade'))
const Privacidade = retryLazy(() => import('@/pages/Privacidade'))

const PageLoader = () => (
  <div className="min-h-screen flex flex-col items-center justify-center w-full bg-background">
    <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
      <div className="h-full bg-accent/80 w-1/3 rounded-full animate-pulse" />
    </div>
  </div>
)

const Diagnostico = retryLazy(() => import('@/pages/Diagnostico'))
const Solucoes = retryLazy(() => import('@/pages/Solucoes'))
const Estatisticas = retryLazy(() => import('@/pages/Estatisticas'))

function AppTracker() {
  usePageTracking()
  useCleanCacheParams()
  return null
}

function RootApp() {
  return (
    <>
      <AppTracker />
      <SmoothScroll />
      <TooltipProvider>
        <Toaster />
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </TooltipProvider>
    </>
  )
}

const routes = createRoutesFromElements(
  <Route element={<RootApp />}>
    {/* Hidden admin statistics route - without public Layout */}
    <Route
      path="/estatisticas"
      element={
        <ProtectedRoute>
          <Estatisticas />
        </ProtectedRoute>
      }
    />

    <Route element={<Layout />}>
      <Route
        path="/"
        element={
          <Suspense fallback={<IndexSkeleton />}>
            <Index />
          </Suspense>
        }
      />
      <Route path="/diagnostico" element={<Diagnostico />} />
      <Route path="/solucoes" element={<Solucoes />} />
      <Route path="/sobre" element={<Sobre />} />
      <Route path="/servicos" element={<Navigate to="/#servicos" replace />} />
      <Route path="/servicos/:slug" element={<Navigate to="/#servicos" replace />} />
      <Route path="/industrias/:slug" element={<IndustryLayer />} />
      <Route path="/metodologia" element={<Metodologia />} />
      <Route path="/termos-de-uso" element={<TermosDeUso />} />
      <Route path="/politica-de-privacidade" element={<PoliticaDePrivacidade />} />
      <Route path="/privacidade" element={<Privacidade />} />
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="/dashboard" element={<Navigate to="/" replace />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Route>,
)

const router = createBrowserRouter(routes)

const App = () => (
  <AuthProvider>
    <ConsentProvider>
      <RouterProvider router={router} />
    </ConsentProvider>
  </AuthProvider>
)

export default App
