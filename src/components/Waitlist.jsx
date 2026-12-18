import { useState } from 'react'
import { siteContent } from '../content'

const STORAGE_KEY = 'bscene-waitlist-emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []

    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) return []

    return [...new Set(
      parsed
        .filter((email) => typeof email === 'string')
        .map((email) => email.trim().toLowerCase())
        .filter(Boolean),
    )]
  } catch {
    return []
  }
}

function Waitlist() {
  const { waitlist } = siteContent
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(readEmails)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(waitlist.error)
      setIsError(true)
      return
    }

    const nextEmails = emails.includes(normalizedEmail)
      ? emails
      : [...emails, normalizedEmail]

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
    } catch {
      // 저장 실패를 무시하고 현재 화면의 등록 상태는 유지합니다.
    }

    setEmails(nextEmails)
    setEmail('')
    setMessage(waitlist.done)
    setIsError(false)
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-copy">
        <p className="section-index">사전 등록</p>
        <h2>
          {waitlist.title.split('\n').map((line, index, lines) => (
            <span key={`${line}-${index}`}>
              {line}
              {index < lines.length - 1 && <br />}
            </span>
          ))}
        </h2>
        <p className="waitlist-description">
          {waitlist.description.split('\n').map((line, index, lines) => (
            <span key={`${line}-${index}`}>
              {line}
              {index < lines.length - 1 && <br />}
            </span>
          ))}
        </p>
      </div>

      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="waitlist-email">{waitlist.emailLabel}</label>
        <div className="waitlist-input-row">
          <input
            id="waitlist-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={waitlist.emailPlaceholder}
            aria-describedby="waitlist-message waitlist-count"
          />
          <button type="submit">{waitlist.button}</button>
        </div>
        <p
          id="waitlist-message"
          className={`waitlist-message ${isError ? 'is-error' : ''}`}
          role="status"
        >
          {message}
        </p>
        <p id="waitlist-count" className="waitlist-count">
          {waitlist.countPrefix} {emails.length}{waitlist.countSuffix}
        </p>
      </form>
    </section>
  )
}

export default Waitlist
