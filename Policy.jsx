import { AlertTriangle } from 'lucide-react'
import { Eyebrow } from '../components/ui'
import { site, hasValue } from '../config/site'

const contactLine = hasValue(site.contact.email)
  ? `email us at ${site.contact.email}`
  : 'use the contact form on our home page'

/* Each policy: [heading, paragraphs or bullet list]. Strings starting with '• ' render as bullets. */
export const policies = {
  privacy: {
    title: 'Privacy policy',
    intro: `This policy explains what information ${site.name} collects through this website and how we use it.`,
    sections: [
      ['What we collect', [
        '• Details you give us through our forms: your name, email, phone number (optional) and message.',
        '• Basic, anonymous usage data from our hosting provider, such as pages visited and browser type.',
      ]],
      ['How we use it', [
        '• To reply to your message, arrange volunteering, or follow up on a pledge or partnership.',
        '• To send updates only if you have asked to receive them. You can unsubscribe at any time.',
        'We do not sell, rent or trade your information with anyone.',
      ]],
      ['Children’s information', [
        'We never publish names, photographs, locations or any identifying detail of the children we support without written consent from their legal guardian or the home’s authorised caregiver, and only where it is in the child’s best interest. See our Child Safeguarding Policy.',
      ]],
      ['Storage and retention', [
        'Form submissions are stored with our form-handling provider and email service. We keep them only as long as needed for the purpose you contacted us about, and delete them on request.',
      ]],
      ['Your rights', [
        `You may ask to see, correct or delete the personal information we hold about you. To do so, ${contactLine}.`,
        'This policy is intended to follow India’s Digital Personal Data Protection Act, 2023.',
      ]],
    ],
  },

  terms: {
    title: 'Terms of use',
    intro: `By using this website you agree to these terms. Please read them carefully.`,
    sections: [
      ['About this website', [
        `This website is operated by ${site.name}, ${site.city}, ${site.state}, India. It shares information about our work and ways to support it.`,
      ]],
      ['Accuracy', [
        'We work hard to publish only accurate and verified information. Where something is still being set up, such as registrations or donation options, we say so clearly. If you spot an error, please tell us.',
      ]],
      ['Donations', [
        '• We accept donations only into accounts held in the name of the organisation, never into personal accounts.',
        '• Anyone asking for money on behalf of HopeNest through a personal account is not authorised by us. Please report it.',
        '• Tax benefits under Section 80G apply only after our 80G approval, which will be announced on this website.',
      ]],
      ['Content and logo', [
        `The ${site.name} name, logo and website content may not be used to raise funds or imply endorsement without our written permission.`,
      ]],
      ['External links', [
        'Links to other websites are provided for convenience. We are not responsible for their content or privacy practices.',
      ]],
      ['Governing law', [
        `These terms are governed by the laws of India, with courts in ${site.city} having jurisdiction.`,
      ]],
    ],
  },

  'child-safeguarding': {
    title: 'Child safeguarding policy',
    intro: `${site.name} exists for children. Their safety, dignity and wellbeing come before every other consideration, including fundraising and publicity.`,
    sections: [
      ['Our commitment', [
        '• Zero tolerance for abuse, exploitation or neglect of any kind.',
        '• Every child is treated with equal respect regardless of gender, caste, religion, disability or background.',
        '• We follow the Juvenile Justice (Care and Protection of Children) Act, 2015 and the POCSO Act, 2012.',
      ]],
      ['Who this applies to', [
        'All founders, staff, trustees, volunteers, interns, partners, donors and visitors who interact with children through HopeNest.',
      ]],
      ['Volunteers and visitors', [
        '• Identity verification and a signed code of conduct before any contact with children.',
        '• Volunteers are never left alone with a child; activities happen in open, visible spaces with a caregiver present.',
        '• No personal contact (phone numbers, social media, gifts or outings) with children outside approved activities.',
        '• Visits only through our team and with the partner home’s permission.',
      ]],
      ['Photographs and stories', [
        '• No photos or videos without written consent from the child’s guardian or authorised caregiver.',
        '• Never publish a child’s full name, home location or any detail that could identify them.',
        '• No images that show children in a degrading, pitiable or vulnerable way. Children are not fundraising props.',
        '• Volunteers may not post photos of children on personal social media.',
      ]],
      ['Reporting a concern', [
        `If you see or suspect anything that puts a child at risk, report it immediately to our designated safeguarding lead (${contactLine}). Every report is taken seriously, handled confidentially, and escalated to the authorities where required.`,
        'In an emergency, call CHILDLINE 1098 (free, 24 hours) or the police on 112.',
      ]],
      ['Review', [
        'This policy is reviewed every year and whenever the law or our work changes.',
      ]],
    ],
  },
}

export default function Policy({ slug }) {
  const p = policies[slug]
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-14 md:px-10 lg:pt-20">
      <Eyebrow>Policies</Eyebrow>
      <h1 className="rise text-5xl font-extrabold leading-[1.05] text-forest md:text-6xl">{p.title}</h1>
      <p className="rise rise-2 mt-6 text-xl leading-relaxed text-charcoal/85">{p.intro}</p>
      <p className="mt-6 flex gap-3 rounded-2xl bg-hope/15 p-4 text-sm text-charcoal/80">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#b9791a]" aria-hidden />
        Draft policy. It will be reviewed by a legal adviser before formal adoption.
      </p>
      <div className="mt-12 space-y-12">
        {p.sections.map(([h, body]) => (
          <section key={h} className="reveal">
            <h2 className="text-2xl font-extrabold text-forest">{h}</h2>
            <div className="mt-4 space-y-3 text-lg leading-relaxed text-charcoal/85">
              {body.some((b) => b.startsWith('• ')) ? (
                <>
                  <ul className="space-y-3">
                    {body.filter((b) => b.startsWith('• ')).map((b) => (
                      <li key={b} className="flex gap-3"><span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-hope" />{b.slice(2)}</li>
                    ))}
                  </ul>
                  {body.filter((b) => !b.startsWith('• ')).map((b) => <p key={b}>{b}</p>)}
                </>
              ) : body.map((b) => <p key={b}>{b}</p>)}
            </div>
          </section>
        ))}
      </div>
      <a href="#top" className="mt-16 inline-block font-heading font-bold text-forest underline underline-offset-4">← Back to home</a>
    </article>
  )
}
