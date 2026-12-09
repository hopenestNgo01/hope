import { useState } from 'react'
import Hero from '../components/Hero'
import { Story, FounderNote, Initiatives, Impact, Approach, GetInvolved, Stories, Faq, DonateBand, Contact } from '../components/Sections'

export default function Home() {
  const [interest, setInterest] = useState('General enquiry')
  return (
    <>
      <Hero />
      <Story />
      <FounderNote />
      <Initiatives />
      <Impact />
      <Approach />
      <GetInvolved onPick={setInterest} />
      <Stories />
      <Faq />
      <DonateBand />
      <Contact interest={interest} setInterest={setInterest} />
    </>
  )
}
