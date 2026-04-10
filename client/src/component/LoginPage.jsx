import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { setCredentials } from '../store/authSlice.js'
import { Field, PrimaryButton, ScreenFrame, SectionTitle, TextInput } from './Shared.jsx'

function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const existingUser = useSelector((state) => state.auth.user)
  const [formData, setFormData] = useState({ email: '', password: '' })

  const updateField = (field) => (event) => {
    setFormData((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    dispatch(
      setCredentials({
        ...(existingUser ?? {}),
        email: formData.email,
      }),
    )

    toast.success('Login successful')
    navigate('/home', { replace: true })
  }

  return (
    <ScreenFrame className="flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,0.08)] sm:p-8">
        <SectionTitle
          title="Signin to your PopX account"
          description="Lorem ipsum dolor sit amet, consectetur adipiscing elit"
        />

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <Field label="Email address" required>
              <TextInput
                required
                type="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={updateField('email')}
              />
            </Field>

            <Field label="Password" required>
              <TextInput
                required
                type="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={updateField('password')}
              />
            </Field>

          <PrimaryButton className="w-full" type="submit" disabled={!formData.email || !formData.password}>
            Login
          </PrimaryButton>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          New here? <Link to="/signup" className="cursor-pointer font-semibold text-violet-700">Create account</Link>
        </p>
      </div>
    </ScreenFrame>
  )
}

export default LoginPage