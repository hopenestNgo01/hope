import { useState } from 'react'
import { Info, Utensils, BookOpen, Backpack, Gift, Cake, Building2, Copy, Check, ShieldCheck, FileText, BarChart3, ClipboardCheck, Receipt, Eye, Lock } from 'lucide-react'
import { Button, Eyebrow, SectionHeading, Accordion } from '../components/ui'
import ContactForm from '../components/ContactForm'
import DonationForm from '../components/DonationForm'
import { gatewayReady } from '../lib/payments'

const funderOffers = [
  [FileText, 'Project proposal & budget', 'A clear proposal with line-item budget, timelines and measurable outcomes.'],
  [BarChart3, 'Quarterly progress reports', 'Activities, numbers reached and spending against budget, every quarter.'],
  [ClipboardCheck, 'Utilisation certificates', 'Formal certificates of fund utilisation, as required for CSR and grants.'],
  [Receipt, 'Audited financials', 'Annual accounts audited by a chartered accountant, shared on request.'],
  [Eye, 'Field visits', 'See the work yourself, arranged in line with our safeguarding policy.'],
  [Building2, 'Employee engagement', 'Volunteering days and drives for your team, planned around real needs.'],
]

const priorities = [
  ['Nutrition programme', 'Monthly groceries and meal days for partner children’s homes in Pune.'],
  ['After-school learning centre', 'Tutoring, a small library and digital literacy for school-going children.'],
  ['Teen mentoring & careers', 'Life skills, career guidance and vocational exposure for 14 to 18 year olds.'],
]
import { site, hasValue } from '../config/site'

const tiers = [
  [Utensils, '₹500', 'Nutritious meals for one child for a week'],
  [BookOpen, '₹1,500', 'A full set of notebooks and stationery for a school year'],
  [Backpack, '₹3,000', 'School bag, uniform and shoes for one child'],
  [Building2, '₹10,000', 'A month of groceries for a small partner home'],
]

const wishlist = [
  ['Learning', 'Notebooks, pencils, geometry boxes, storybooks (English, Marathi, Hindi), school bags'],
  ['Food', 'Rice, dal, atta, oil, milk powder, dry fruits, seasonal fruit'],
  ['Everyday care', 'Soap, toothpaste, sanitary pads, towels, new innerwear and socks'],
  ['Play', 'Sports equipment, board games, art supplies'],
]

const donationFaqs = [
  ['When will online donations open?', 'As soon as our registration and organisation bank account are verified. We will not accept money into personal accounts. Leave your details below and we will tell you the day it opens.'],
  ['Will I receive a receipt?', 'Yes. Every donation will receive an official receipt from HopeNest Foundation. Receipts with 80G tax benefit will be issued only after our 80G approval.'],
  ['Can I donate items instead of money?', 'Yes, and it helps a lot. Please check the wishlist and message us first, so we collect what is actually needed and avoid waste.'],
  ['Can I give monthly?', 'Yes. Choose “Monthly” in the donation form. Regular giving lets us plan meals and classes months ahead, and you can stop at any time by emailing us.'],
  ['Can NRIs or people abroad donate?', 'Not yet. Indian law (FCRA) requires a separate registration before any organisation can accept foreign contributions. Until then we can only accept donations from Indian citizens from Indian funds.'],
  ['How will my money be used?', 'Directly on the programmes on this website. We will publish a yearly report showing what was received and how it was spent.'],
]

function CopyRow({ label, value }) {
  const [ok, setOk] = useState(false)
  if (!hasValue(value)) return null
  return (
    <div className="flex items-center justify-between gap-4 border-b border-forest/10 py-3">
      <div><p className="text-xs font-bold uppercase tracking-wider text-charcoal/60">{label}</p><p className="font-mono font-medium">{value}</p></div>
      <button
        onClick={() => { navigator.clipboard?.writeText(value); setOk(true); setTimeout(() => setOk(false), 1500) }}
        aria-label={`Copy ${label}`}
        className="rounded-full p-2 text-forest hover:bg-forest/10"
      >{ok ? <Check size={18} /> : <Copy size={18} />}</button>
    </div>
  )
}

function GiveNow() {
  const d = site.donations
  return (
    <div className="rounded-3xl bg-white p-8 ring-1 ring-forest/10 md:p-10">
      <p className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3 py-1 text-xs font-bold text-forest"><ShieldCheck size={14} />Official organisation account</p>
      {hasValue(d.paymentLink) && <Button href={d.paymentLink} target="_blank" rel="noreferrer" className="mt-6 w-full">Donate securely online</Button>}
      <div className="mt-6 grid items-start gap-8 sm:grid-cols-2">
        {hasValue(d.upiQrImage) && <img src={d.upiQrImage} alt="UPI QR code for HopeNest Foundation" className="w-full max-w-[14rem] rounded-2xl ring-1 ring-forest/10" />}
        <div>
          <CopyRow label="UPI ID" value={d.upiId} />
          <CopyRow label="Account name" value={d.bank.accountName} />
          <CopyRow label="Account number" value={d.bank.accountNumber} />
          <CopyRow label="IFSC" value={d.bank.ifsc} />
          <CopyRow label="Bank" value={[d.bank.bankName, d.bank.branch].filter(hasValue).join(', ')} />
        </div>
      </div>
      <p className="mt-6 text-sm text-charcoal/70">After donating, please email your transaction details so we can send your receipt.</p>
    </div>
  )
}

export default function Donate() {
  const [interest, setInterest] = useState('Donate in kind')
  const open = site.donations.enabled
  // in-page jump that doesn't touch the hash (the hash is used for routing)
  const toForm = (e, pick) => { e.preventDefault(); setInterest(pick); document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' }) }
  const toDonate = (e) => { e.preventDefault(); document.getElementById('give')?.scrollIntoView({ behavior: 'smooth' }) }
  const d = site.donations
  const hasDirect = open && [d.upiId, d.bank.accountNumber, d.paymentLink].some(hasValue)

  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-hope/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 md:px-10 lg:pt-20">
          <Eyebrow>Ways to give</Eyebrow>
          <h1 className="rise max-w-4xl text-5xl font-extrabold leading-[1.02] text-forest md:text-7xl">Your support becomes a meal, a notebook, a chance.</h1>
          <p className="rise rise-2 mt-8 max-w-2xl text-lg leading-relaxed text-charcoal/85">Every contribution, big or small, goes directly into food, education and care for children in {site.city}. Here is how you can help today.</p>
          <div className="rise rise-3 mt-10 flex flex-wrap gap-4">
            <Button href="#give" onClick={toDonate}>{gatewayReady() ? 'Donate now' : 'Pledge your support'}</Button>
            <Button href="#funders" variant="line" onClick={(e) => { e.preventDefault(); document.getElementById('funders')?.scrollIntoView({ behavior: 'smooth' }) }}>For CSR & funders</Button>
          </div>
          {!gatewayReady() && (
            <div role="note" className="rise rise-3 mt-10 flex max-w-3xl gap-4 rounded-2xl border border-hope/50 bg-hope/15 p-5">
              <Info className="mt-0.5 shrink-0 text-[#b9791a]" aria-hidden />
              <p><strong className="font-heading">Online payments open soon.</strong> We are completing our legal registration and bank verification first, because we will never accept money we cannot properly receipt and account for. Pledge your support below and we will contact you the day payments open, or help today by volunteering or donating items.</p>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map(([Icon, amt, d]) => (
            <div key={amt} className="reveal group rounded-3xl bg-white p-7 ring-1 ring-forest/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-hope/20 text-[#b9791a] transition-colors group-hover:bg-hope group-hover:text-charcoal"><Icon size={22} aria-hidden /></span>
              <p className="mt-6 font-heading text-4xl font-extrabold text-forest">{amt}</p>
              <p className="mt-2 text-charcoal/80">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-charcoal/60">Indicative costs based on local prices in {site.city}. Final programme costs will be published in our reports.</p>
      </section>

      <section id="give" className="bg-[#efede2] py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={gatewayReady() ? 'Donate' : 'Pledge'} title={gatewayReady() ? 'Give securely online' : 'Pledge your support'}>
              {gatewayReady() ? 'Choose an amount, once or monthly. Every donation receives an official receipt by email.' : 'Choose an amount and tell us who you are. No payment is taken now; we contact you personally the day payments open.'}
            </SectionHeading>
            <ul className="reveal mt-10 space-y-4">
              {[[ShieldCheck, 'Only into the organisation’s own account, never a personal one'], [Receipt, 'Official receipt for every rupee'], [BarChart3, 'Yearly report on how funds were used'], [Lock, 'Your details are never shared or sold']].map(([Icon, t]) => (
                <li key={t} className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest text-hope"><Icon size={16} aria-hidden /></span>{t}</li>
              ))}
            </ul>
          </div>
          <div className="reveal space-y-6 lg:col-span-7">
            <DonationForm />
            {hasDirect && <><p className="font-heading font-bold text-forest">Prefer UPI or bank transfer?</p><GiveNow /></>}
          </div>
        </div>
      </section>

      <section id="funders" className="relative overflow-hidden bg-forest py-24 text-warm lg:py-32">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-hope/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            <SectionHeading light eyebrow="CSR, foundations & grants" title="Fund a programme with us" className="lg:col-span-6">
              We are looking for long-term partners who care about accountability as much as we do. Here is what every funder can expect from HopeNest.
            </SectionHeading>
            <div className="reveal lg:col-span-6">
              <p className="font-heading font-bold text-hope">Funding priorities</p>
              <ol className="mt-4 divide-y divide-warm/15 border-y border-warm/15">
                {priorities.map(([t, dsc], i) => (
                  <li key={t} className="flex gap-5 py-5">
                    <span className="font-heading text-2xl font-extrabold text-hope/70">0{i + 1}</span>
                    <div><p className="font-heading text-lg font-bold">{t}</p><p className="mt-1 text-warm/70">{dsc}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-warm/15 sm:grid-cols-2 lg:grid-cols-3">
            {funderOffers.map(([Icon, t, dsc]) => (
              <div key={t} className="reveal bg-forest p-8">
                <Icon className="text-hope" size={26} aria-hidden />
                <h3 className="mt-5 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-warm/70">{dsc}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-12 flex flex-col gap-6 rounded-3xl bg-warm/10 p-8 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-warm/80"><strong className="text-warm">Compliance status:</strong> CSR funds need our 12A, 80G and CSR-1 registrations, which are in progress. See the live tracker on our <a href="#impact" className="text-hope underline">transparency section</a>.</p>
            <Button href="#enquire" variant="hope" onClick={(e) => toForm(e, 'Partnership / CSR')}>Request our proposal</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10">
        <div className="grid gap-14 lg:grid-cols-2">
          <div className="reveal">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-forest text-hope"><Gift size={26} aria-hidden /></span>
            <h2 className="mt-6 text-3xl font-extrabold text-forest md:text-4xl">Donate in kind</h2>
            <p className="mt-4 text-lg text-charcoal/80">New or gently used items in good condition. Please message us before dropping anything off.</p>
            <dl className="mt-8 divide-y divide-forest/10 border-y border-forest/10">
              {wishlist.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-3"><dt className="font-heading font-bold text-forest">{k}</dt><dd className="text-charcoal/80 sm:col-span-2">{v}</dd></div>
              ))}
            </dl>
            <Button href="#enquire" variant="line" className="mt-8" onClick={(e) => toForm(e, 'Donate in kind')}>Offer items</Button>
          </div>
          <div className="reveal space-y-6">
            <div className="rounded-3xl bg-forest p-8 text-warm md:p-10">
              <Cake className="text-hope" size={30} aria-hidden />
              <h2 className="mt-5 text-3xl font-extrabold">Celebrate with us</h2>
              <p className="mt-3 text-warm/80">Mark a birthday, anniversary or memorial by sponsoring a special meal or activity day for children at a partner home.</p>
              <Button href="#enquire" variant="hope" className="mt-6" onClick={(e) => toForm(e, 'Celebrate an occasion')}>Plan an occasion</Button>
            </div>
            <div className="rounded-3xl bg-hope/25 p-8 md:p-10">
              <Building2 className="text-forest" size={30} aria-hidden />
              <h2 className="mt-5 text-3xl font-extrabold text-forest">Corporate & CSR</h2>
              <p className="mt-3 text-charcoal/80">Employee volunteering days, donation drives and long-term programme partnerships. CSR funding opens after our CSR-1 registration.</p>
              <Button href="#enquire" variant="forest" className="mt-6" onClick={(e) => toForm(e, 'Partnership / CSR')}>Start a conversation</Button>
            </div>
          </div>
        </div>
      </section>

      <section id="enquire" className="bg-[#efede2] py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-12">
          <SectionHeading eyebrow="Talk to us" title="Items, occasions & partnerships" className="lg:col-span-5">
            Offering items, planning a celebration, or exploring CSR or grant funding? Tell us a little and we will reply within two working days.
          </SectionHeading>
          <div className="reveal lg:col-span-7">
            <ContactForm interest={interest} setInterest={setInterest} source="Donate page enquiry" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-10 lg:grid-cols-12 lg:py-32">
        <SectionHeading eyebrow="Good to know" title="Giving, explained" className="lg:col-span-5" />
        <div className="reveal lg:col-span-7"><Accordion items={donationFaqs} /></div>
      </section>
    </>
  )
}
