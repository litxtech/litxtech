import { useState } from 'react'
import { Link } from 'react-router-dom'
import { trackEvent } from '@/lib/publicCms'
import { SigoPolicyPage, SigoSection } from './SigoPolicyPage'

const emptyForm = {
  name: '',
  email: '',
  username: '',
  details: '',
  website_url_hp: '',
}

export function SigoAppAccountDeletion() {
  const [form, setForm] = useState(emptyForm)
  const [confirmed, setConfirmed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [reference, setReference] = useState('')
  const [error, setError] = useState('')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')

    const message = [
      'Sigo account deletion request',
      `Sigo username: ${form.username.trim()}`,
      `Account email: ${form.email.trim()}`,
      '',
      'Additional details:',
      form.details.trim() || '(none provided)',
      '',
      'Submitted from: https://www.litxtech.com/sigo/delete-account',
    ].join('\n')

    try {
      const response = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: 'Sigo Account Deletion Request',
          message,
          website_url_hp: form.website_url_hp,
        }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Your request could not be sent. Please try again.')
      setReference(data.reference_code || '')
      setForm(emptyForm)
      setConfirmed(false)
      trackEvent('contact_submit', '/sigo/delete-account')
    } catch (err: any) {
      setError(err?.message || 'Your request could not be sent. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <SigoPolicyPage
      title="Sigo Account Deletion"
      eyebrow="Delete Account"
      description="Request deletion of your Sigo account and personal data, read the Account Deletion Policy, and learn what is deleted, what may be retained, processing times, and important warnings."
      path="/sigo/delete-account"
    >
      <SigoSection title="1. Request deletion">
        <p>
          Submit the form below to request deletion of your Sigo account and associated personal data. Use the email address registered to your
          Sigo account so we can verify ownership. We may contact you for additional verification. We will never ask for your password.
        </p>

        {reference ? (
          <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="font-semibold text-emerald-900">Your deletion request has been received.</p>
            {reference && (
              <p className="mt-2 text-sm text-emerald-800">
                Reference: <span className="font-semibold">{reference}</span>
              </p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-emerald-800">
              Keep this reference for your records. We will verify account ownership and begin the deletion process. Verified requests are
              normally completed within 30 days. If we need more information, we will contact you at the email address you provided.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-5"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-gray-900">
                Full name <span className="text-red-600">*</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  maxLength={120}
                  autoComplete="name"
                  className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </label>
              <label className="block text-sm font-medium text-gray-900">
                Email registered to Sigo <span className="text-red-600">*</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  maxLength={254}
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </label>
            </div>

            <label className="block text-sm font-medium text-gray-900">
              Sigo username <span className="text-red-600">*</span>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                required
                maxLength={60}
                autoComplete="username"
                placeholder="@username"
                className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </label>

            <label className="block text-sm font-medium text-gray-900">
              Additional details or reason (optional)
              <textarea
                name="details"
                value={form.details}
                onChange={handleChange}
                rows={5}
                maxLength={2000}
                placeholder="Tell us anything that may help us identify your account or process your request."
                className="mt-1.5 w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </label>

            <input
              type="text"
              name="website_url_hp"
              value={form.website_url_hp}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <label className="flex items-start gap-3 text-sm leading-relaxed text-gray-700">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(event) => setConfirmed(event.target.checked)}
                required
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>
                I understand that account deletion is permanent, cannot be undone, and that uninstalling the app does not delete my account.
              </span>
            </label>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? 'Submitting…' : 'Submit deletion request'}
            </button>

            <p className="text-xs leading-relaxed text-gray-500">
              We use these details only to verify and process your deletion request. See our{' '}
              <Link className="font-medium text-indigo-600 hover:text-indigo-700" to="/sigo/privacy">
                Privacy Policy
              </Link>{' '}
              for more information.
            </p>
          </form>
        )}

        <p>
          If you cannot use the form, email us at{' '}
          <a className="font-medium text-indigo-600 hover:text-indigo-700" href="mailto:support@litxtech.com?subject=Sigo%20Account%20Deletion">
            support@litxtech.com
          </a>{' '}
          with the subject line "Sigo Account Deletion" and include your Sigo username and registered email address.
        </p>
      </SigoSection>

      <SigoSection title="2. Account Deletion Policy">
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-5">
          <p className="font-semibold text-gray-900">
            When a verified deletion request is processed, the Sigo account is permanently closed and cannot be restored.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-gray-700">
            We aim to complete verified deletion requests within 30 days. Account data is deleted or anonymized, except where retention is
            required by law or necessary for security, fraud prevention, child safety, or an open report or dispute.
          </p>
        </div>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Permanent closure.</strong> You will be signed out and will not be able to sign in again with the same account. Creating a new
            account later does not restore deleted data.
          </li>
          <li>
            <strong>Data removed.</strong> Account details, profile information, photos, saved location, privacy preferences, coin balance and
            transaction history, and personal messages stored in our systems are deleted or anonymized.
          </li>
          <li>
            <strong>Limited retention.</strong> We may retain records required for legal obligations, tax and accounting, security incidents,
            child safety reports, law enforcement requests, legal claims, and limited backup recovery.
          </li>
          <li>
            <strong>Content shared with others.</strong> Messages you sent may remain visible to other participants in their chat history. We
            cannot delete copies that other users saved, screenshotted, or exported.
          </li>
          <li>
            <strong>Uninstall is not deletion.</strong> Removing the app from your device leaves your account active. You must submit a request
            through this page.
          </li>
          <li>
            <strong>App store subscriptions.</strong> Deleting your Sigo account does not cancel subscriptions purchased through Apple or Google.
            You must cancel them in your app store account settings.
          </li>
        </ul>
        <p>
          The detailed sections below form part of this Account Deletion Policy and explain each step in more detail.
        </p>
      </SigoSection>

      <SigoSection title="3. What happens after we verify your request">
        <p>
          Once we verify your request, we will deactivate the account and begin the deletion process. We aim to complete verified deletion
          requests within 30 days, unless a longer period is required by law or necessary for security, fraud prevention, or the resolution of an
          ongoing report or dispute.
        </p>
        <p>
          You will be signed out of the account, and you will not be able to sign in again with the same account. Deletion is permanent and cannot
          be undone. If you create a new account later, it will be treated as a new account with no connection to the deleted one.
        </p>
      </SigoSection>

      <SigoSection title="4. Data that is deleted or anonymized">
        <p>
          Subject to the exceptions described below, deletion includes your account record, profile information, profile photo, saved location,
          privacy preferences, coin balance and coin transaction history, and personal messages and attachments stored in our systems. Where full
          deletion is not technically feasible, we may anonymize data so that it can no longer be associated with you.
        </p>
        <p>
          Content that you shared with other users may remain in their chat history. For example, messages you sent may still be visible to the
          other participants in a conversation, because those messages form part of their records. We cannot delete copies that other users have
          saved, screenshotted, or exported outside the Service.
        </p>
      </SigoSection>

      <SigoSection title="5. Data that may be retained">
        <p>
          We may retain limited records for a period after deletion when necessary for the following purposes:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Complying with legal obligations, tax, accounting, and record-keeping requirements.</li>
          <li>Investigating fraud, abuse, security incidents, or violations of our Terms of Service.</li>
          <li>Responding to child safety reports, law enforcement requests, or other legal process.</li>
          <li>Establishing, exercising, or defending legal claims.</li>
          <li>Maintaining backup and disaster recovery systems for a limited period.</li>
        </ul>
        <p>
          Retained records are limited to what is necessary for the relevant purpose, are protected by appropriate safeguards, and are deleted or
          anonymized when no longer needed.
        </p>
      </SigoSection>

      <SigoSection title="6. Important warnings">
        <p>
          Deleting the Sigo app from your device does not delete your account or your data. You must submit a deletion request as described above.
          If you only uninstall the app, your account remains active and your profile may continue to be visible according to your settings.
        </p>
        <p>
          Deletion is irreversible. You will lose access to your messages, coins, and other account data. If you have an active paid feature or
          subscription purchased through an app store, deleting your Sigo account does not automatically cancel the subscription; you must manage
          or cancel it through your Apple or Google account settings.
        </p>
        <p>
          If you have an open report, appeal, or safety investigation, we may need to retain relevant records until the matter is resolved. We may
          also be required to preserve data in response to a legal hold.
        </p>
      </SigoSection>

      <SigoSection title="7. Access and correction before deletion">
        <p>
          If you want a copy of your account information before deleting it, or if you want to correct inaccurate information, contact us at the
          same email address. We will respond as required by applicable law. Some information can be updated directly in the app.
        </p>
      </SigoSection>

      <SigoSection title="8. Contact">
        <p>
          For questions about account deletion or your personal data, contact:
        </p>
        <p>
          <strong>LitxTech LLC</strong>
          <br />
          Wyoming, United States
          <br />
          Email:{' '}
          <a className="font-medium text-indigo-600 hover:text-indigo-700" href="mailto:support@litxtech.com">
            support@litxtech.com
          </a>
          <br />
          Subject line: "Sigo Account Deletion".
        </p>
        <p>
          Our{' '}
          <Link className="font-medium text-indigo-600 hover:text-indigo-700" to="/sigo/privacy">
            Privacy Policy
          </Link>{' '}
          provides more information about how we handle personal data.
        </p>
      </SigoSection>
    </SigoPolicyPage>
  )
}
