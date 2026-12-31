import { lazy, Suspense } from 'react'
import { Route, Routes, useOutletContext } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'

const FeedPage = lazy(() => import('./pages/FeedPage').then((mod) => ({ default: mod.FeedPage })))
const PropertyDetailPage = lazy(() =>
  import('./pages/PropertyDetailPage').then((mod) => ({ default: mod.PropertyDetailPage })),
)

function HomeRoute() {
  const { openPaper } = useOutletContext<{ openPaper: () => void }>()
  return <HomePage onOpenReader={openPaper} />
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomeRoute />} />
        <Route
          path="/feed"
          element={
            <Suspense fallback={<p className="wrap">Loading network preview…</p>}>
              <FeedPage />
            </Suspense>
          }
        />
        <Route
          path="/properties/:slug/:view"
          element={
            <Suspense fallback={<p className="wrap">Loading listing…</p>}>
              <PropertyDetailPage />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
