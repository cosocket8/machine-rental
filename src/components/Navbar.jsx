
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import logo from '../assets/logo.jpeg'

export default function Navbar() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)

  useEffect(() => {
    const loadRole = async (u) => {
      if (!u) {
        setRole(null)
        return
      }

      const { data } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', u.id)
        .single()

      setRole(data?.role || null)
    }

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      loadRole(data.user)
    })

    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user || null)
      loadRole(session?.user || null)
    })

    return () => sub.subscription.unsubscribe()
  }, [])

  const isAdmin = role === 'admin'

  return (
    <nav className="bg-[#0d1b2a] shadow-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-3 sm:py-4 flex flex-col md:flex-row justify-between items-center gap-3">

        {/* Logo */}
        <button
          onClick={() => navigate(isAdmin ? '/home' : '/')}
          className="flex items-center justify-center shrink-0"
        >
          <img
            src={logo}
            alt="Cosocket"
            className="w-[220px] sm:w-[250px] md:w-auto h-auto md:h-20 object-contain rounded-md"
          />
        </button>

        {/* Navigation buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">

          {!isAdmin && (
            <>
              <button
                onClick={() => navigate('/list-machine')}
                className="flex items-center gap-1 sm:gap-2 bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg"
              >
                <span className="text-lg leading-none">⊕</span>
                List Your Machine
              </button>

              <button
                onClick={() => navigate('/about')}
                className="border border-gray-400 text-gray-200 hover:bg-white hover:text-[#0d1b2a] text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-lg transition"
              >
                About Us
              </button>
            </>
          )}

          {user ? (
            <button
              onClick={() => navigate('/home')}
              className="bg-brand-600 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-lg hover:bg-brand-700"
            >
              Dashboard
            </button>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="bg-brand-600 text-white text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-lg hover:bg-brand-700"
            >
              Login / Sign Up
            </button>
          )}

        </div>
      </div>
    </nav>
  )
}
