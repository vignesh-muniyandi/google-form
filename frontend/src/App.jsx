import { useState, useEffect } from 'react'
import axios from 'axios'
import HeaderCard from './components/HeaderCard.jsx'
import InputField from './components/InputField.jsx'
import FileUploadField from './components/FileUploadField.jsx'
import Footer from './components/Footer.jsx'
import formFields from './data/formFields.js'

const requiredFields = formFields.filter((field) => field.type === 'text' && field.name.match(/^(fullName|fatherName|aadharNumber|panNumber)$/))
const requiredFileFields = formFields.filter((field) => field.type === 'file' && field.name.match(/^(aadharFile|panFile)$/))

function App({ googleOAuthConfigured = false }) {
  const apiBaseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '')

  const [formData, setFormData] = useState({})
  const [errors, setErrors] = useState({})
  const [userEmail, setUserEmail] = useState('')
  const [userProfile, setUserProfile] = useState({})
  const [userAccessToken, setUserAccessToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')
  const [submitError, setSubmitError] = useState('')

  // Initialize user from localStorage on mount
  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail')
    const storedName = localStorage.getItem('userName')
    const storedPicture = localStorage.getItem('userPicture')
    const storedToken = localStorage.getItem('userAccessToken')
    if (storedEmail) {
      setUserEmail(storedEmail)
      setUserProfile({ email: storedEmail, name: storedName, picture: storedPicture })
      setUserAccessToken(storedToken || '')
    }
  }, [])

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: false }))
  }

  const handleFileChange = (event) => {
    const { name } = event.target
    const file = event.target.files?.[0]
    if (!file) return

    const allowed = ['image/jpeg', 'image/png', 'application/pdf']
    const maxSize = 100 * 1024 * 1024 // 100MB

    if (!allowed.includes(file.type)) {
      setErrors((prev) => ({ ...prev, [name]: true }))
      setSubmitError('Unsupported file type. Only JPEG, PNG and PDF are allowed.')
      return
    }

    if (file.size > maxSize) {
      setErrors((prev) => ({ ...prev, [name]: true }))
      setSubmitError('File size exceeds 100 MB limit')
      return
    }

    setFormData((prev) => ({ ...prev, [name]: file }))
    setErrors((prev) => ({ ...prev, [name]: false }))
    setSubmitError('')
  }

  const handleRemoveFile = (fieldName) => {
    setFormData((prev) => ({ ...prev, [fieldName]: null }))
    setErrors((prev) => ({ ...prev, [fieldName]: false }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validation = {}
    let hasError = false

    requiredFields.forEach((field) => {
      const key = field.name
      const value = formData[key]
      if (!value || (typeof value === 'string' && value.trim() === '')) {
        validation[key] = true
        hasError = true
      }
    })

    requiredFileFields.forEach((field) => {
      const key = field.name
      const value = formData[key]
      if (!value) {
        validation[key] = true
        hasError = true
      }
    })

    if (hasError) {
      setErrors(validation)
      return
    }

    try {
      setLoading(true)
      setSubmitError('')
      setSubmitMessage('')

      const formDataToSend = new FormData()

      formFields.forEach((field) => {
        const value = formData[field.name]
        if (field.type === 'file' && value instanceof File) {
          formDataToSend.append(field.name, value)
        } else if (field.type === 'text') {
          const resolvedValue = field.name === 'email' ? (value || userEmail || '') : value
          if (resolvedValue) {
            formDataToSend.append(field.name, resolvedValue)
          }
        }
      })

      if (userAccessToken) {
        formDataToSend.append('googleAccessToken', userAccessToken)
      }

      const response = await axios.post(`${apiBaseUrl}/api/interns`, formDataToSend, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      console.log('Submission successful:', response.data)
      setSubmitMessage('Form submitted successfully!')
      setFormData({})
      setErrors({})
      setTimeout(() => setSubmitMessage(''), 3000)
    } catch (error) {
      console.error('Submission error:', error)

      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
        setSubmitError(`Unable to reach the server. Make sure the backend is running at ${apiBaseUrl}.`)
      } else if (error.response?.data?.message) {
        setSubmitError(error.response.data.message)
      } else {
        setSubmitError(error.message || 'Failed to submit form')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setFormData({})
    setErrors({})
    setSubmitMessage('')
    setSubmitError('')
  }

  return (
    <div className="min-h-screen font-sans px-4 py-10 sm:px-6 forms-root">
      <div className="mx-auto w-full max-w-[768px]">
        <HeaderCard
          userEmail={userEmail}
          setUserEmail={setUserEmail}
          setUserProfile={setUserProfile}
          userProfile={userProfile}
          setUserAccessToken={setUserAccessToken}
          googleOAuthConfigured={googleOAuthConfigured}
        />
        <form className="mt-4" onSubmit={handleSubmit} noValidate>
          {formFields.map((field) => {
            const fieldName = field.name
            const hasError = errors[fieldName]
            return field.type === 'file' ? (
              <FileUploadField
                key={fieldName}
                name={fieldName}
                label={field.label}
                required
                file={formData[fieldName] ?? null}
                fileName={formData[fieldName]?.name ?? ''}
                fileType={formData[fieldName]?.type ?? ''}
                onFileChange={handleFileChange}
                onRemoveFile={handleRemoveFile}
                error={hasError}
              />
            ) : (
              <InputField
                key={fieldName}
                name={fieldName}
                label={field.label}
                required
                value={formData[fieldName] ?? ''}
                onChange={handleInputChange}
                error={hasError}
              />
            )
          })}

          {submitError && <div className="mt-4 rounded bg-red-50 border border-red-200 p-3 text-sm text-red-600">{submitError}</div>}
          {submitMessage && <div className="mt-4 rounded bg-green-50 border border-green-200 p-3 text-sm text-green-600">{submitMessage}</div>}

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-[4px] bg-[#673ab7] px-6 py-3 text-sm font-medium text-white transition duration-200 hover:bg-[#5e35b1] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="text-[#673ab7] text-sm font-medium transition duration-200 hover:underline"
            >
              Clear form
            </button>
          </div>
          <Footer />
        </form>
      </div>
    </div>
  )
}

export default App
