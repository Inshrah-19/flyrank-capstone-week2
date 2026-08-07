export type FormValues = {
  fullName: string
  email: string
  password: string
  confirmPassword: string
  darkMode: boolean
  emailNotifications: boolean
}

export type FormErrors = Partial<Record<keyof FormValues, string>>

export type FieldName = keyof FormValues

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateField(name: FieldName, values: FormValues): string | undefined {
  switch (name) {
    case 'fullName':
      return values.fullName.trim().length >= 2
        ? undefined
        : 'Please enter your full name.'
    case 'email':
      if (!values.email.trim()) {
        return 'Email address is required.'
      }
      return emailPattern.test(values.email.trim())
        ? undefined
        : 'Enter a valid email address.'
    case 'password':
      if (!values.password) {
        return 'Password is required.'
      }
      return values.password.length >= 8
        ? undefined
        : 'Password must be at least 8 characters.'
    case 'confirmPassword':
      if (!values.confirmPassword) {
        return 'Please confirm your password.'
      }
      return values.confirmPassword === values.password
        ? undefined
        : 'Passwords do not match.'
    default:
      return undefined
  }
}

export function validateForm(values: FormValues): FormErrors {
  return {
    fullName: validateField('fullName', values),
    email: validateField('email', values),
    password: validateField('password', values),
    confirmPassword: validateField('confirmPassword', values),
  }
}
