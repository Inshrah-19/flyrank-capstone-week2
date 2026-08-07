import { describe, expect, it } from 'vitest'
import { validateForm } from './settingsValidation'

describe('validateForm', () => {
  it('returns errors for missing or invalid fields', () => {
    const errors = validateForm({
      fullName: 'A',
      email: 'invalid',
      password: '123',
      confirmPassword: '321',
      darkMode: false,
      emailNotifications: true,
    })

    expect(errors.fullName).toBe('Please enter your full name.')
    expect(errors.email).toBe('Enter a valid email address.')
    expect(errors.password).toBe('Password must be at least 8 characters.')
    expect(errors.confirmPassword).toBe('Passwords do not match.')
  })

  it('accepts a valid form', () => {
    const errors = validateForm({
      fullName: 'Ada Lovelace',
      email: 'ada@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      darkMode: true,
      emailNotifications: false,
    })

    expect(errors).toEqual({
      fullName: undefined,
      email: undefined,
      password: undefined,
      confirmPassword: undefined,
    })
  })
})
