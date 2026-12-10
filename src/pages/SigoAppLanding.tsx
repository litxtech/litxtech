import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Sparkles,
  MapPin,
  MessageCircle,
  Video,
  Coins,
  ShieldCheck,
  Lock,
  Users,
  Languages,
  FileText,
  Trash2,
  ShieldAlert,
  ChevronDown,
  Smartphone,
  EyeOff,
  Flag,
  Ban,
  Globe2
} from 'lucide-react'
import { SeoHead } from '../components/marketing/SeoHead'

const accent = '#818cf8'

const features = [
  {
    icon: MapPin,
    title: 'Nearby discovery, without the exact pin',
    description:
      'See who is active around you through a map and a list view. Sigo rounds coordinates to roughly one kilometer and shows distances in whole kilometers, so you can find people nearby without revealing your precise address.'
  },
  {
    icon: MessageCircle,
    title: 'Messaging that keeps the conversation moving',
    description:
      'Send text, photos, and location messages in real time. Edit, react, reply, mute, archive, and block. Messages are delivered through our realtime backend and remain available when you reopen the app.'
  },
  {
    icon: Languages,
    title: 'Built-in translation',
    description:
      'When you want to understand a message in another language, ask Sigo to translate it. Translation is optional and only the message you choose is sent to the translation provider.'
  },
  {
    icon: Video,
    title: 'Live video and voice calls',
    description:
      'Start a real-time call from a conversation using LiveKit-powered media infrastructure. See call history and duration, and manage paid call features with in-app coins where available.'
  },
  {
    icon: EyeOff,
    title: 'Privacy controls that are actually private',
    description:
      'Choose whether you appear in discovery, whether your last-seen status is visible, and whether location sharing is enabled. Your exact coordinates are stored privately and are never shown to other users.'
  },
  {
    icon: ShieldCheck,
    title: 'Safety tools in the conversation',
    description:
      'Report profiles and messages, block users, and control who can start a new chat with you. Reports can be reviewed for moderation, and child safety reports are prioritized.'
  }
]

const privacyPoints = [
  'Exact coordinates are visible only to you and are never exposed to other users through the app.',
  'Nearby results use rounded coordinates and rounded distances rather than a precise position.',
  'Location sharing is optional and off by default; you can remove your saved location at any time.',
  'Location messages are shared only with the members of the conversation where you send them.',
  'Sigo does not sell your personal information or use private message content for advertising profiles.',
  'Sigo messages are not end-to-end encrypted. We disclose this clearly instead of implying otherwise.'
]

const safetyPoints = [
  'Sigo is strictly for adults aged 18 and over. Underage accounts are closed when identified.',
  'Child sexual abuse and exploitation is prohibited with zero tolerance and may be reported to authorities.',
  'Harassment, threats, hate speech, fraud, impersonation, and non-consensual recording are prohibited.',
  'You can report and block from profiles and chats, and reports may lead to content removal or account termination.',
  'Call and message metadata is retained for safety, fraud prevention, and legal compliance.',
  'Urgent child safety concerns should be reported to local emergency services first, then to Sigo support.'
]

const faqs = [
  {
    question: 'What is Sigo?',
    answer:
      'Sigo is an adults-only social discovery and communication app from LitxTech. It combines nearby discovery, private messaging, optional translation, location sharing, and live video or voice calls in one place. Sigo is designed for people who want to meet others nearby while keeping control over what they share.'
  },
  {
    question: 'Who can use Sigo?',
    answer:
      'Sigo is intended only for people who are at least 18 years old and legally permitted to use the service in their country. Registration includes a date-of-birth declaration and a server-side age check. Providing a false age or creating an account for someone under 18 is a serious violation and can result in permanent termination.'
  },
  {
    question: 'How does location privacy work?',
    answer:
      'Your exact saved coordinates are stored in a private area of the database and are shown only to you. Nearby discovery uses coordinates rounded to approximately one kilometer and distances rounded to whole kilometers. If you send a location message in a chat, that specific location is shared with that conversation. You can change or remove your saved location from your profile at any time.'
  },
  {
    question: 'Are Sigo messages end-to-end encrypted?',
    answer:
      'No. Sigo messages are protected in transit and by database access controls, but they are not end-to-end encrypted. This means the service is technically able to access message content for delivery, storage, safety, and moderation. We state this clearly so you can decide what to share. Avoid sending financial account numbers, government identifiers, or medical records through Sigo.'
  },
  {
    question: 'How do I report someone or delete my account?',
    answer:
      'Use the Report and Block actions on a profile or inside a chat. For account deletion, follow the instructions on our Account Deletion page and email support from the address registered to your account. Deleting the app from your device does not delete your account; you must submit a deletion request. Verified requests are targeted for completion within 30 days, subject to legal retention.'
  },
  {
    question: 'Where can I find the legal documents?',
    answer:
      'The Sigo Legal Center contains the Privacy Policy, Terms of Service, Child Safety Policy, and Account Deletion instructions. All four documents are published in English at stable URLs under litxtech.com/sigo and are linked from the app store listings and this page.'
  }
]

export function SigoAppLanding() {
  const [openFaq, setOpenFaq] = useState<string | null>(null)

  return (
    <div className="bg-[#0b1020] text-white">
      <SeoHead
        title="Sigo | Nearby social discovery by LitxTech"
        description="Sigo is an adults-only social discovery app with nearby people, private messaging, translation, location sharing, and live video calls. Read the Privacy Policy, Terms of Service, Child Safety Policy, and account deletion instructions."
        path="/sigo"
      />

      <section className="relative isolate overflow-hidden px-6 pt-16 pb-24 lg:px-12 lg:pt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e1b4b]/90 via-[#0b1020] to-[#0b1020]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(129,140,248,0.22),transparent)]" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-14 lg:flex-row lg:gap-16">
          <div className="max-w-xl space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-indigo-100">
              <Sparkles className="h-4 w-4" style={{ color: accent }} />
              <span>Sigo · 18+ social discovery · LitxTech</span>
            </div>
            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Meet people nearby, on your terms
            </h1>
            <p className="text-lg leading-relaxed text-indigo-100/90">
              Sigo is a modern social discovery app for adults who want to connect with people around them without giving up their privacy. Browse
              nearby users on a map or in a list, start a conversation, translate a message, share a place when you choose, and move to a live
              video or voice call when you are ready.
            </p>
            <p className="text-base leading-relaxed text-indigo-100/80">
              Sigo is built around clear choices: you decide whether you appear in discovery, whether your last-seen status is visible, and whether
              your location is shared. Your exact coordinates remain private, and location sharing stays optional. This page brings the product
              overview and every legal document together in one place.
            </p>
            <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#legal"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-xl transition hover:bg-indigo-50"
              >
                <FileText className="h-4 w-4" /> Legal documents
              </a>
              <Link
                to="/sigo/privacy"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-white/45 hover:bg-white/10"
              >
                <Lock className="h-4 w-4" /> Privacy Policy
              </Link>
              <Link
                to="/sigo/delete-account"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:border-white/45 hover:bg-white/10"
              >
                <Trash2 className="h-4 w-4" /> Delete account
              </Link>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-indigo-200/75 lg:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <Smartphone className="h-3.5 w-3.5" /> Built for Android &amp; iOS
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <ShieldAlert className="h-3.5 w-3.5" /> 18+ only
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                <Globe2 className="h-3.5 w-3.5" /> English legal center
              </span>
            </div>
          </div>

          <motion.div
            className="relative mx-auto w-full max-w-sm overflow-hidden rounded-[36px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75 }}
            whileHover={{ y: -6 }}
          >
            <div className="flex min-h-[360px] flex-col justify-between rounded-[28px] border border-white/15 bg-[#12182e] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">Sigo</p>
                  <p className="text-xs text-indigo-200/70">Nearby now</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/15">
                  <Users className="h-5 w-5 text-indigo-200" />
                </div>
              </div>
              <div className="my-6 space-y-3">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold">A</div>
                    <div>
                      <p className="text-sm font-medium text-white">Alex</p>
                      <p className="text-xs text-indigo-200/60">2 km away · approximate</p>
                    </div>
                  </div>
                  <MessageCircle className="h-4 w-4 text-indigo-300" />
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold">M</div>
                    <div>
                      <p className="text-sm font-medium text-white">Mia</p>
                      <p className="text-xs text-indigo-200/60">4 km away · approximate</p>
                    </div>
                  </div>
                  <Video className="h-4 w-4 text-indigo-300" />
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-dashed border-white/15 px-4 py-3 text-xs text-indigo-200/60">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4" /> Location rounded for privacy
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-xs text-indigo-100/80">
                <span className="inline-flex items-center gap-2">
                  <Lock className="h-4 w-4" /> Exact pin stays private
                </span>
                <span className="inline-flex items-center gap-2">
                  <Coins className="h-4 w-4" /> Coins
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20 text-slate-900 lg:px-12">
        <div className="mx-auto max-w-5xl space-y-10">
          <div className="space-y-4 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">What Sigo is</p>
            <h2 className="text-3xl font-bold">A calmer way to meet people nearby</h2>
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-600">
              Most social apps ask you to broadcast as much as possible. Sigo takes a different approach. Discovery is local, but it is
              approximate. Conversations are real time, but they are not promised to be secret. Safety tools are part of the conversation, not
              buried in a help center. The result is an app that helps you find people nearby while keeping the choice about what to reveal in
              your hands.
            </p>
            <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-600">
              Sigo is developed by LitxTech, a software studio that builds consumer and business products. The app combines a native mobile
              experience with a Supabase backend, Cloudflare media infrastructure, LiveKit real-time calls, Mapbox maps, and an optional
              translation provider. Every legal document on this site describes how those pieces work together.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Adults only',
                desc: 'Sigo is designed for users aged 18 and over. Age is declared at registration and checked on the server. Underage accounts are closed when identified.'
              },
              {
                title: 'Approximate by design',
                desc: 'Nearby discovery shows an approximate area and rounded distance. Your exact saved coordinates are never shown to other users through the app.'
              },
              {
                title: 'Clear legal terms',
                desc: 'Privacy, terms, child safety, and account deletion are published in English at stable URLs for app store review and for you to read before signing up.'
              }
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f1428] px-6 py-20 text-white lg:px-12">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: accent }}>
              Features
            </p>
            <h2 className="mt-2 text-3xl font-bold">Everything in one conversation</h2>
            <p className="mx-auto mt-3 max-w-2xl text-indigo-200/80">
              Sigo brings discovery, messaging, translation, location, and calls together without turning your profile into a public billboard.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <motion.div
                key={f.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-fit rounded-xl bg-white/10 p-3" style={{ color: accent }}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-indigo-100/85">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b1020] px-6 py-20 text-white lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-xl backdrop-blur lg:p-10">
            <div className="flex items-center gap-3">
              <Lock className="h-9 w-9 shrink-0" style={{ color: accent }} />
              <h2 className="text-2xl font-bold">Location privacy, explained</h2>
            </div>
            <p className="mt-4 leading-relaxed text-indigo-100/85">
              Location is one of the most sensitive pieces of information a social app can hold. Sigo treats it that way. Your exact coordinates
              are stored in a private area of the database and are visible only to you. Discovery uses rounded coordinates, and distances are
              rounded to whole kilometers. When you send a location in a chat, you are making a deliberate choice to share that place with the
              members of that conversation.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-indigo-100/85">
              {privacyPoints.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 shadow-xl backdrop-blur lg:p-10">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-9 w-9 shrink-0" style={{ color: accent }} />
              <h2 className="text-2xl font-bold">Safety is a product feature</h2>
            </div>
            <p className="mt-4 leading-relaxed text-indigo-100/85">
              Sigo is for adults, and the safety rules are written for that reality. Reporting and blocking are available where you need them, and
              reports can lead to content removal, feature restrictions, or account termination. Child safety reports are prioritized and may be
              shared with law enforcement or child protection organizations where required.
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-indigo-100/85">
              {safetyPoints.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-300" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/sigo/child-safety"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <ShieldAlert className="h-4 w-4" /> Child Safety Policy
              </Link>
              <Link
                to="/sigo/terms"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Ban className="h-4 w-4" /> Community rules
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="legal" className="bg-[#080c18] px-6 py-20 text-white lg:px-12">
        <div className="mx-auto max-w-5xl space-y-10">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: accent }}>
              Sigo Legal Center
            </p>
            <h2 className="mt-2 text-3xl font-bold">Every document, one place</h2>
            <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-indigo-200/80">
              These are the official documents referenced in the Sigo app and app store listings. All four are written in English and are
              maintained by LitxTech LLC. Use the permanent URLs below for store review, support, and privacy requests.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center gap-3">
                <Lock className="h-5 w-5" style={{ color: accent }} />
                <h3 className="text-lg font-semibold">Privacy Policy</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100/80">
                Data categories, purposes, legal bases, location privacy, processors, international transfers, retention, security, and your
                rights.
              </p>
              <p className="mt-4 font-mono text-xs text-indigo-300/80">https://www.litxtech.com/sigo/privacy</p>
              <Link
                to="/sigo/privacy"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <FileText className="h-4 w-4" /> Open Privacy Policy
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5" style={{ color: accent }} />
                <h3 className="text-lg font-semibold">Terms of Service</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100/80">
                Eligibility, account security, acceptable use, messaging and calls, location, coins, content licence, moderation, disclaimers,
                liability, and governing law.
              </p>
              <p className="mt-4 font-mono text-xs text-indigo-300/80">https://www.litxtech.com/sigo/terms</p>
              <Link
                to="/sigo/terms"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <FileText className="h-4 w-4" /> Open Terms of Service
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center gap-3">
                <ShieldAlert className="h-5 w-5" style={{ color: accent }} />
                <h3 className="text-lg font-semibold">Child Safety Policy</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100/80">
                The 18+ rule, zero tolerance for child sexual abuse and exploitation, age safeguards, reporting and blocking, enforcement, and
                cooperation with authorities.
              </p>
              <p className="mt-4 font-mono text-xs text-indigo-300/80">https://www.litxtech.com/sigo/child-safety</p>
              <Link
                to="/sigo/child-safety"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <ShieldAlert className="h-4 w-4" /> Open Child Safety Policy
              </Link>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-center gap-3">
                <Trash2 className="h-5 w-5" style={{ color: accent }} />
                <h3 className="text-lg font-semibold">Account Deletion</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-indigo-100/80">
                How to request deletion, what is deleted or anonymized, what may be retained, processing times, and important warnings about
                uninstalling the app.
              </p>
              <p className="mt-4 font-mono text-xs text-indigo-300/80">https://www.litxtech.com/sigo/delete-account</p>
              <Link
                to="/sigo/delete-account"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Trash2 className="h-4 w-4" /> Open Account Deletion
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 text-sm leading-relaxed text-indigo-100/85 lg:p-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Flag className="h-5 w-5" style={{ color: accent }} />
              A note for app store review
            </h3>
            <ul className="mt-4 space-y-2">
              <li>• Sigo is an adults-only app. The 18+ requirement is stated in the Privacy Policy, Terms of Service, and Child Safety Policy.</li>
              <li>• Sigo contains user-generated content, private messaging, and live video or voice communication. Reporting and blocking are available in the app.</li>
              <li>• Sigo does not claim end-to-end encryption. The Privacy Policy and Terms describe the actual security model.</li>
              <li>• Location sharing is optional. Exact coordinates remain private, and nearby discovery uses rounded data.</li>
              <li>• Account deletion instructions are available at a stable public URL and by email from the registered address.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#0b1020] px-6 py-20 text-white lg:px-12">
        <div className="mx-auto max-w-4xl space-y-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: accent }}>
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-bold">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                  onClick={() => setOpenFaq((prev) => (prev === faq.question ? null : faq.question))}
                >
                  <span className="pr-4 text-lg font-semibold text-white">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-indigo-300 transition-transform ${openFaq === faq.question ? 'rotate-180' : ''}`}
                  />
                </button>
                <motion.div
                  className="overflow-hidden"
                  initial={false}
                  animate={{ height: openFaq === faq.question ? 'auto' : 0 }}
                  transition={{ duration: 0.28 }}
                >
                  <p className="px-6 pb-4 text-sm leading-relaxed text-indigo-100/88">{faq.answer}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#080c18] px-6 py-16 text-white lg:px-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
          <div className="rounded-2xl bg-indigo-500/15 p-4">
            <Smartphone className="h-8 w-8 text-indigo-200" />
          </div>
          <h2 className="text-2xl font-bold">Sigo is built for Android and iOS</h2>
          <p className="max-w-2xl leading-relaxed text-indigo-100/80">
            Store availability will be announced when the app is released. Until then, the documents on this page are the official legal
            references for Sigo. For support, privacy requests, child safety reports, or account deletion, contact LitxTech using the links below.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/sigo/privacy"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-indigo-50"
            >
              <Lock className="h-4 w-4" /> Privacy
            </Link>
            <Link
              to="/sigo/terms"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <FileText className="h-4 w-4" /> Terms
            </Link>
            <Link
              to="/sigo/child-safety"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <ShieldAlert className="h-4 w-4" /> Child safety
            </Link>
            <Link
              to="/sigo/delete-account"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Trash2 className="h-4 w-4" /> Delete account
            </Link>
          </div>
          <a className="text-sm font-medium text-indigo-300 hover:text-white" href="mailto:support@litxtech.com">
            support@litxtech.com
          </a>
        </div>
      </section>

      <footer className="border-t border-white/5 bg-[#060914] px-6 py-10 text-sm text-indigo-200/70 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between">
          <p>
            Sigo is provided by <strong className="text-white">LitxTech</strong>. Personal data is processed as described in the Privacy Policy.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/sigo" className="font-medium hover:underline" style={{ color: accent }}>
              Overview
            </Link>
            <Link to="/sigo/privacy" className="font-medium hover:underline" style={{ color: accent }}>
              Privacy
            </Link>
            <Link to="/sigo/terms" className="font-medium hover:underline" style={{ color: accent }}>
              Terms
            </Link>
            <Link to="/sigo/child-safety" className="font-medium hover:underline" style={{ color: accent }}>
              Child safety
            </Link>
            <Link to="/sigo/delete-account" className="font-medium hover:underline" style={{ color: accent }}>
              Delete account
            </Link>
            <Link to="/" className="font-medium hover:underline" style={{ color: accent }}>
              LitxTech home
            </Link>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-indigo-300/40">© {new Date().getFullYear()} LitxTech. All rights reserved.</p>
      </footer>
    </div>
  )
}
