import { SigoPolicyPage, SigoSection } from './SigoPolicyPage'

export function SigoAppChildSafety() {
  return (
    <SigoPolicyPage
      title="Sigo Child Safety Policy"
      eyebrow="Child Safety"
      description="Sigo's 18+ policy, zero-tolerance approach to child sexual abuse and exploitation, age safeguards, reporting and blocking tools, enforcement, and cooperation with authorities."
      path="/sigo/child-safety"
    >
      <div className="rounded-xl border-l-4 border-indigo-600 bg-gray-50 p-5">
        <p className="text-base font-semibold leading-relaxed text-gray-900">
          Zero tolerance. Any account involved in child sexual abuse or exploitation will be permanently closed. Where required by law or
          necessary to protect a child, we will report the matter to law enforcement, NCMEC, and other relevant authorities. This policy applies
          without exception.
        </p>
      </div>

      <SigoSection title="1. Our commitment">
        <p>
          Sigo is an adults-only service. Protecting children from harm is a fundamental requirement of how we operate, not an afterthought.
          LitxTech has zero tolerance for child sexual abuse and exploitation (CSAE), child sexual abuse material (CSAM), grooming,
          sextortion, trafficking, and any other form of abuse or inappropriate conduct involving minors.
        </p>
        <p>
          Any account that we determine belongs to a person under 18 is closed, and associated personal data is deleted, subject to legal
          retention obligations. We cooperate with law enforcement and child protection organizations where required or appropriate.
        </p>
      </SigoSection>

      <SigoSection title="2. Age safeguards">
        <p>
          Sigo requires users to declare their date of birth during registration and applies a server-side check to enforce the 18+ requirement.
          We may use additional signals and manual review to detect and remove underage accounts. We do not knowingly allow anyone under 18 to
          create or maintain an account.
        </p>
        <p>
          Misrepresenting your age, using another person's identity, or helping a person under 18 access Sigo is a serious violation and will
          result in account termination. We may report such conduct to the appropriate authorities.
        </p>
      </SigoSection>

      <SigoSection title="3. Prohibited conduct">
        <p>
          The following conduct is strictly prohibited on Sigo and will be treated as a zero-tolerance violation:
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Creating, uploading, requesting, sharing, or attempting to access child sexual abuse material.</li>
          <li>Sexual or inappropriate communication with a person under 18, including grooming or sextortion.</li>
          <li>Sharing a child's image, voice, or personal information without appropriate consent.</li>
          <li>Recruiting, luring, arranging to meet, or exploiting a child through the Service.</li>
          <li>Encouraging, facilitating, or concealing any of the conduct above.</li>
          <li>Failing to report known or suspected child safety violations to us or to the appropriate authorities.</li>
        </ul>
      </SigoSection>

      <SigoSection title="4. Reporting and blocking">
        <p>
          If you encounter an account, message, image, or behavior that may involve a child, use the in-app <strong>Report</strong> and{' '}
          <strong>Block</strong> actions available on profiles and in chats. Blocking prevents the blocked user from starting new conversations
          with you and from discovering you through the Service.
        </p>
        <p>
          You can also contact us directly at{' '}
          <a className="font-medium text-indigo-600 hover:text-indigo-700" href="mailto:support@litxtech.com?subject=Sigo%20Child%20Safety">
            support@litxtech.com
          </a>{' '}
          with the subject line "Sigo Child Safety". Please include the username involved, any relevant chat or profile details, and a description
          of what happened. Do not forward or distribute suspected abuse material; describe it instead.
        </p>
        <p>
          If there is an immediate risk to a child's life or safety, contact your local emergency services or law enforcement first. You can also
          report suspected CSAM to the National Center for Missing &amp; Exploited Children (NCMEC) through its reporting channels or to the
          relevant authority in your country.
        </p>
      </SigoSection>

      <SigoSection title="5. Review and enforcement">
        <p>
          Child safety reports are prioritized. We may review the reported account, associated content, and relevant metadata to assess the risk and
          take appropriate action. Depending on the circumstances, we may remove content, restrict features, suspend the account, permanently
          terminate the account, preserve evidence, and report to law enforcement, NCMEC, or other child protection authorities.
        </p>
        <p className="font-semibold text-gray-900">
          Accounts and content involved in child sexual abuse or exploitation will be permanently removed, and we will send reports to the
          competent authorities whenever the law requires it.
        </p>
        <p>
          We maintain records of child safety reports and enforcement actions as required by applicable law and to support the safety of our
          community. We do not disclose the identity of reporters except where required by law or necessary to protect a child.
        </p>
      </SigoSection>

      <SigoSection title="6. User responsibility">
        <p>
          Every user shares responsibility for keeping Sigo safe. You must not use the Service to contact, solicit, or harm a minor, and you must
          report suspected abuse when you encounter it. You must not share or redistribute suspected abuse material, even for the purpose of
          reporting it. Report it through the in-app tools or to the appropriate authorities instead.
        </p>
        <p>
          You are also responsible for the content you upload. If you are unsure whether content is appropriate, do not upload it. When in doubt,
          ask us before sharing.
        </p>
      </SigoSection>

      <SigoSection title="7. Cooperation with authorities">
        <p>
          LitxTech cooperates with law enforcement, child protection agencies, and industry partners in the investigation and prevention of child
          sexual exploitation. We may preserve and disclose information when we believe in good faith that it is necessary to comply with law,
          respond to valid legal process, or protect the safety of a child or any other person.
        </p>
      </SigoSection>

      <SigoSection title="8. Prevention and awareness">
        <p>
          We design our age controls, reporting tools, and moderation processes to reduce the risk of child exploitation. We may also provide
          safety information in the app and on this website, and we review our practices as our Service and applicable standards evolve.
        </p>
        <p>
          Parents and guardians can help by monitoring their children's device use and by contacting us if they believe a child has accessed Sigo.
          We will investigate and take appropriate action.
        </p>
      </SigoSection>

      <SigoSection title="9. Policy updates and contact">
        <p>
          We may update this Child Safety Policy to reflect changes in law, platform requirements, or our practices. The current version will
          always be published on this page.
        </p>
        <p>
          For child safety questions or reports, contact:
        </p>
        <p>
          <strong>LitxTech LLC</strong>
          <br />
          Wyoming, United States
          <br />
          Email:{' '}
          <a className="font-medium text-indigo-600 hover:text-indigo-700" href="mailto:support@litxtech.com?subject=Sigo%20Child%20Safety">
            support@litxtech.com
          </a>
          <br />
          Subject line: "Sigo Child Safety".
        </p>
      </SigoSection>
    </SigoPolicyPage>
  )
}
