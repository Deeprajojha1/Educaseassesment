import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { logout } from '../store/authSlice.js'
import { PrimaryButton, ScreenFrame } from './Shared.jsx'
import defaultAvatar from '../assets/human-vs-robot.webp'

function Avatar({ name, imageSrc = defaultAvatar }) {
  const initials = name
    ? name
        .split(' ')
        .map((part) => part[0])
        .filter(Boolean)
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'PX'

  return (
    <div className="relative h-20 w-20 shrink-0 rounded-full bg-[linear-gradient(135deg,#cfd8ff,#8a6cff)] p-1.5 shadow-[0_14px_35px_rgba(111,52,255,0.18)] sm:h-24 sm:w-24">
      {imageSrc ? (
        <img
          src={imageSrc}
          alt="Profile"
          className="h-full w-full rounded-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950 text-lg font-bold text-white sm:text-xl">
          {initials}
        </div>
      )}
      <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-[#6f34ff] text-white shadow-lg">
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[2]">
          <path d="M3 7h4l2-3h6l2 3h4v12H3V7Z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      </div>
    </div>
  )
}

function InfoRow({ label, value }) {
  return (
    <div className="border-t border-slate-300/70 pt-5 first:border-t-0 first:pt-0">
      <p className="text-[0.72rem] font-extrabold uppercase tracking-[0.22em] text-slate-400">{label}</p>
      <p className="mt-2 text-[1.02rem] font-semibold text-slate-950">{value}</p>
    </div>
  )
}

function HomePage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth.user) ?? {}

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Logged out successfully')
    navigate('/', { replace: true })
  }

  return (
    <ScreenFrame className="px-3 py-4 sm:px-5 lg:px-6 lg:py-6">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-2xl items-start justify-center">
        <main className="w-full overflow-hidden rounded-[1.5rem] bg-[#dceaff] shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
          <header className="border-b border-slate-400/40 px-4 py-4 sm:px-6 sm:py-5">
            <h1 className="text-[1.55rem] font-semibold tracking-[-0.03em] text-slate-900 sm:text-[1.9rem]">
              Account Settings
            </h1>
          </header>

          <section className="px-4 py-4 sm:px-6 sm:py-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4 sm:gap-5">
                <Avatar name={user.fullName || 'Deepraj Ojha'} />
                <div className="pt-1 sm:pt-2">
                  <h2 className="text-[1.45rem] font-extrabold leading-tight tracking-[-0.03em] text-slate-950 sm:text-[1.75rem]">
                    {user.fullName || 'Deepraj Ojha'}
                  </h2>
                  <p className="mt-1 text-[0.98rem] text-slate-600 sm:text-[1.05rem]">
                    {user.email || 'ojhadeepraj72@gmail.com'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="self-start cursor-pointer font-extrabold uppercase tracking-[0.14em] text-[#ff2e2e] transition hover:text-[#e11d48]"
              >
                Sign Out
              </button>
            </div>

            <div className="mt-8 max-w-2xl rounded-3xl bg-transparent">
              <h3 className="text-[0.98rem] font-bold text-slate-700">About me</h3>
              <p className="mt-3 max-w-2xl text-[1.03rem] leading-7 text-slate-800">
                “Almost everything worthwhile carries with it some sort of risk, whether it’s starting a new business,
                whether it’s leaving home, whether it’s getting married, or whether it’s flying into space.” - Chris
                Hadfield
              </p>
            </div>

            <div className="mt-8 space-y-6 border-t border-slate-400/50 pt-6 sm:mt-10 sm:pt-7">
              <InfoRow label="Phone number" value={user.phoneNumber || 'Not provided'} />
              <InfoRow label="Agency status" value={user.isAgency ? 'Yes' : 'No'} />
              <InfoRow label="Company" value={user.companyName || 'Not provided'} />
            </div>

            <div className="mt-6 sm:hidden">
              <PrimaryButton className="w-full" onClick={handleLogout}>
                Sign Out
              </PrimaryButton>
            </div>
          </section>
        </main>
      </div>
    </ScreenFrame>
  )
}

export default HomePage