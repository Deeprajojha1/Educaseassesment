import { Link, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ScreenFrame, SectionTitle } from './Shared.jsx'

function LandingPage() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated)

  if (isAuthenticated) {
    return <Navigate to="/home" replace />
  }

  return (
    <ScreenFrame className="flex items-end justify-center px-4 py-8 sm:items-center sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.10)] backdrop-blur-xl sm:p-10">
        <SectionTitle
          title="Welcome to PopX"
          description="Lorem ipsum dolor sit amet consectetur adipiscing elit"
        />

        <div className="mt-10 space-y-4">
          <Link
            to="/signup"
            className="flex h-14 w-full cursor-pointer items-center justify-center rounded-xl bg-[#6f34ff] font-semibold text-white shadow-[0_16px_28px_rgba(111,52,255,0.24)] transition hover:-translate-y-0.5 hover:bg-[#632af0]"
          >
            Create Account
          </Link>
          <Link
            to="/login"
            className="flex h-14 w-full cursor-pointer items-center justify-center rounded-xl border border-violet-200 bg-violet-100 font-semibold text-violet-700 transition hover:bg-violet-200"
          >
            Already Registered? Login
          </Link>
        </div>
      </div>
    </ScreenFrame>
  )
}

export default LandingPage