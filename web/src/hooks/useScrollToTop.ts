import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Hook to scroll to the top of the page when the route changes
 */
function useScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])
}

export default useScrollToTop
