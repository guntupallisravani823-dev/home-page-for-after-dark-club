import { Hero } from '@/components/after-dark/hero'
import { MeetingInfo } from '@/components/after-dark/meeting-info'
import { SiteFooter, SiteHeader } from '@/components/after-dark/site-chrome'
import { WhatWeDo } from '@/components/after-dark/what-we-do'

export default function Page() {
  return (
    <div className="ad">
      <SiteHeader />
      <main>
        <Hero />
        <WhatWeDo />
        <MeetingInfo />
      </main>
      <SiteFooter />
    </div>
  )
}
