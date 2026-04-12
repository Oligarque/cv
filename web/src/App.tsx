import { Route, Routes } from 'react-router-dom'
import ActricesPage from './pages/ActricesPage'
import AndroidPage from './pages/AndroidPage'
import CvPage from './pages/CvPage'
import NotFoundPage from './pages/NotFoundPage'
import SerpentPage from './pages/SerpentPage'
import VoyagePage from './pages/VoyagePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<CvPage />} />
      <Route path="/voyage" element={<VoyagePage />} />
      <Route path="/android" element={<AndroidPage />} />
      <Route path="/actrices" element={<ActricesPage />} />
      <Route path="/serpent" element={<SerpentPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
