import { useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import './SettingsForm.css'
import { validateForm } from './settingsValidation'
import type { FieldName, FormErrors, FormValues } from './settingsValidation'

type TextFieldProps = {
  id: string
  label: string
  name: FieldName
  type?: 'text' | 'email' | 'password'
  value: string
  error?: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onBlur: () => void
  autoComplete?: string
}

const initialValues: FormValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  darkMode: false,
  emailNotifications: true,
}

function TextField({
  id,
  label,
  name,
  type = 'text',
  value,
  error,
  onChange,
  onBlur,
  autoComplete,
}: TextFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p className="field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

type ToggleRowProps = {
  id: string
  label: string
  description: string
  checked: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

function ToggleRow({ id, label, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="toggle-row">
      <label className="toggle-label" htmlFor={id}>
        <span>{label}</span>
        <span className="toggle-description">{description}</span>
      </label>
      <input id={id} type="checkbox" checked={checked} onChange={onChange} />
    </div>
  )
}

export default function SettingsForm() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    fullName: false,
    email: false,
    password: false,
    confirmPassword: false,
    darkMode: false,
    emailNotifications: false,
  })
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const errors = useMemo(() => validateForm(values), [values])

  const visibleErrors = useMemo(() => {
    const nextErrors: FormErrors = {}

    ;(Object.keys(errors) as FieldName[]).forEach((field) => {
      if ((touched[field] || hasSubmitted) && errors[field]) {
        nextErrors[field] = errors[field]
      }
    })

    return nextErrors
  }, [errors, hasSubmitted, touched])

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = event.target

    setValues((currentValues) => ({
      ...currentValues,
      [name]: type === 'checkbox' ? checked : value,
    }))

    if (type === 'checkbox') {
      setTouched((currentTouched) => ({ ...currentTouched, [name as FieldName]: true }))
    }
  }

  const handleBlur = (fieldName: FieldName) => {
    setTouched((currentTouched) => ({ ...currentTouched, [fieldName]: true }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setHasSubmitted(true)
    setTouched({
      fullName: true,
      email: true,
      password: true,
      confirmPassword: true,
      darkMode: true,
      emailNotifications: true,
    })

    const nextErrors = validateForm(values)

    if (Object.values(nextErrors).some(Boolean)) {
      return
    }

    setIsSubmitting(true)
    setSubmitMessage('')

    await new Promise((resolve) => window.setTimeout(resolve, 900))

    setIsSubmitting(false)
    setSubmitMessage('Settings saved successfully.')
  }

  const isValid = Object.values(visibleErrors).every((error) => !error)

  return (
    <section className="settings-card" aria-labelledby="settings-title">
      <header className="settings-header">
        <div>
          <p className="eyebrow">Account preferences</p>
          <h1 id="settings-title">Settings</h1>
          <p className="settings-description">
            Update your profile details and notification preferences.
          </p>
        </div>
      </header>

      <form className="settings-form" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Profile</legend>
          <div className="form-grid">
            <TextField
              id="fullName"
              label="Full Name"
              name="fullName"
              type="text"
              value={values.fullName}
              error={visibleErrors.fullName}
              onChange={handleChange}
              onBlur={() => handleBlur('fullName')}
              autoComplete="name"
            />

            <TextField
              id="email"
              label="Email Address"
              name="email"
              type="email"
              value={values.email}
              error={visibleErrors.email}
              onChange={handleChange}
              onBlur={() => handleBlur('email')}
              autoComplete="email"
            />

            <TextField
              id="password"
              label="Password"
              name="password"
              type="password"
              value={values.password}
              error={visibleErrors.password}
              onChange={handleChange}
              onBlur={() => handleBlur('password')}
              autoComplete="new-password"
            />

            <TextField
              id="confirmPassword"
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={values.confirmPassword}
              error={visibleErrors.confirmPassword}
              onChange={handleChange}
              onBlur={() => handleBlur('confirmPassword')}
              autoComplete="new-password"
            />
          </div>
        </fieldset>

        <fieldset>
          <legend>Preferences</legend>
          <ToggleRow
            id="darkMode"
            label="Dark Mode"
            description="Switch to a darker interface for late-night work."
            checked={values.darkMode}
            onChange={handleChange}
          />
          <ToggleRow
            id="emailNotifications"
            label="Email Notifications"
            description="Receive product updates and weekly summaries."
            checked={values.emailNotifications}
            onChange={handleChange}
          />
        </fieldset>

        <div className="form-actions">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : 'Save Changes'}
          </button>
          <p className={`submit-status ${isValid && hasSubmitted ? 'success' : ''}`}>
            {submitMessage || 'Your changes will be saved securely.'}
          </p>
        </div>
      </form>
    </section>
  )
}
