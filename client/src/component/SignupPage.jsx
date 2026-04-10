import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { setCredentials } from '../store/authSlice.js'
import { Field, PrimaryButton, ScreenFrame, SectionTitle, TextInput } from './Shared.jsx'

function SignupPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    agency: 'yes',
  })

  const updateField = (field) => (event) => {
    setFormData((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    dispatch(
      setCredentials({
        fullName: formData.fullName,
        phoneNumber: formData.phoneNumber,
        email: formData.email,
        companyName: formData.companyName,
        isAgency: formData.agency === 'yes',
        password: formData.password,
      }),
    )

    toast.success('Account created successfully')
    navigate('/home', { replace: true })
  }

  return (
    <ScreenFrame className="flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,0.08)] sm:p-8">
        <SectionTitle title="Create your PopX account" />

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <Field label="Full Name" required>
              <TextInput
                required
                placeholder="Full Name*"
                value={formData.fullName}
                onChange={updateField('fullName')}
              />
            </Field>

            <Field label="Phone number" required>
              <TextInput
                required
                placeholder="Phone number*"
                value={formData.phoneNumber}
                onChange={updateField('phoneNumber')}
              />
            </Field>

            <Field label="Email address" required>
              <TextInput
                required
                type="email"
                placeholder="Email address*"
                value={formData.email}
                onChange={updateField('email')}
              />
            </Field>

            <Field label="Password" required>
              <TextInput
                required
                type="password"
                placeholder="Password*"
                value={formData.password}
                onChange={updateField('password')}
              />
            </Field>

            <Field label="Company name">
              <TextInput
                placeholder="Company name"
                value={formData.companyName}
                onChange={updateField('companyName')}
              />
            </Field>

            <fieldset>
              <legend className="mb-4 text-sm font-semibold text-slate-500">Are you an Agency?</legend>
              <div className="flex gap-8">
                {['yes', 'no'].map((value) => (
                  <label key={value} className="flex cursor-pointer items-center gap-3 text-violet-700">
                    <input
                      type="radio"
                      name="agency"
                      value={value}
                      checked={formData.agency === value}
                      onChange={updateField('agency')}
                      className="h-4 w-4 accent-violet-600"
                    />
                    <span className="text-base font-medium capitalize">{value}</span>
                  </label>
                ))}
              </div>
            </fieldset>

          <PrimaryButton className="w-full" type="submit">
            Create Account
          </PrimaryButton>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account? <Link to="/login" className="cursor-pointer font-semibold text-violet-700">Login</Link>
        </p>
      </div>
    </ScreenFrame>
  )
}

export default SignupPage