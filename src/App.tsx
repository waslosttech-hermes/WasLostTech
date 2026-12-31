import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useOutletContext, useParams } from 'react-router-dom'
import { isDetailView } from './listings'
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

function RetiredListingRedirect() {
  const { view } = useParams()
  const nextView = isDetailView(view) ? view : 'mission'
  return <Navigate to={`/properties/5d-earth-madeira/${nextView}`} replace />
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
        <Route path="/properties/manitoulin-eco-park" element={<RetiredListingRedirect />} />
        <Route path="/properties/manitoulin-eco-park/:view" element={<RetiredListingRedirect />} />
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
