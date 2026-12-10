import { Link } from 'react-router-dom'
import { SigoPolicyPage, SigoSection } from './SigoPolicyPage'

export function SigoAppAccountDeletion() {
  return (
    <SigoPolicyPage
      title="Sigo Account Deletion"
      eyebrow="Delete Account"
      description="How to request deletion of your Sigo account and personal data, what is deleted, what may be retained, processing times, and important warnings."
      path="/sigo/delete-account"
    >
      <SigoSection title="1. How to request deletion">
        <p>
          You can request deletion of your Sigo account and associated personal data by emailing us from the email address registered to your
          account. Send your request to{' '}
          <a className="font-medium text-indigo-600 hover:text-indigo-700" href="mailto:support@litxtech.com?subject=Sigo%20Account%20Deletion">
            support@litxtech.com
          </a>{' '}
          with the subject line "Sigo Account Deletion".
        </p>
        <p>
          Include your Sigo username and the email address associated with the account. We may ask for additional information to verify that you
          are the account owner. This verification protects you from unauthorized deletion. We will not ask you for your password by email.
        </p>
      </SigoSection>

      <SigoSection title="2. What happens after we verify your request">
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

      <SigoSection title="3. Data that is deleted or anonymized">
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

      <SigoSection title="4. Data that may be retained">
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

      <SigoSection title="5. Important warnings">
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

      <SigoSection title="6. Access and correction before deletion">
        <p>
          If you want a copy of your account information before deleting it, or if you want to correct inaccurate information, contact us at the
          same email address. We will respond as required by applicable law. Some information can be updated directly in the app.
        </p>
      </SigoSection>

      <SigoSection title="7. Contact">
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
