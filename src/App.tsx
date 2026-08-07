import { useState } from 'react'
import './App.css'

type FormState = {
  name: string
  email: string
  theme: string
  language: string
  notifications: boolean
  autoSave: boolean
}

function App() {
  const [formData, setFormData] = useState<FormState>({
    name: 'Ava Patel',
    email: 'ava@flyrank.dev',
    theme: 'dark',
    language: 'en',
    notifications: true,
    autoSave: true,
  })

  const [savedMessage, setSavedMessage] = useState('')

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = event.target

    if (type === 'checkbox') {
      const checked = (event.target as HTMLInputElement).checked
      setFormData((current) => ({ ...current, [name]: checked }))
      return
    }

    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSavedMessage(`Settings saved for ${formData.name}.`)
  }

  return (
    <main className="settings-page">
      <section className="settings-card">
        <div className="settings-header">
          <div>
            <p className="eyebrow">Preferences</p>
            <h1>Account settings</h1>
            <p className="description">
              Update your workspace preferences and keep your profile in sync.
            </p>
          </div>
          <div className="status-pill">Live</div>
        </div>

        <form className="settings-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <label className="field">
              <span>Full name</span>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </label>

            <label className="field">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </label>

            <label className="field">
              <span>Theme</span>
              <select name="theme" value={formData.theme} onChange={handleChange}>
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="system">System</option>
              </select>
            </label>

            <label className="field">
              <span>Language</span>
              <select name="language" value={formData.language} onChange={handleChange}>
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
              </select>
            </label>
          </div>

          <div className="toggle-group">
            <label className="toggle-row">
              <span>
                <strong>Email notifications</strong>
                <small>Receive updates about account activity.</small>
              </span>
              <input
                type="checkbox"
                name="notifications"
                checked={formData.notifications}
                onChange={handleChange}
              />
            </label>

            <label className="toggle-row">
              <span>
                <strong>Auto-save drafts</strong>
                <small>Save changes automatically while you edit.</small>
              </span>
              <input
                type="checkbox"
                name="autoSave"
                checked={formData.autoSave}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="actions">
            <button type="submit">Save settings</button>
            {savedMessage ? <p className="success-message">{savedMessage}</p> : null}
          </div>
        </form>
      </section>
    </main>
  )
}

export default App
