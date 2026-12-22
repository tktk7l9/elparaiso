import type { Metadata } from 'next'
import { ExternalMark } from 'src/components/ExternalMark'
import { Headline } from 'src/components/Headline'
import { PageTitle } from 'src/components/PageTitle'
import { STORE_URL } from 'src/lib/nav'

export const metadata: Metadata = {
  title: 'store',
  description: 'EL PARAISOのオンラインストア。',
}

// The navigation links straight to the store; this page answers bookmarks and links to /store.
export default function Store() {
  return (
    <main className="text-center">
      <Headline />
      <PageTitle>store</PageTitle>
      <div className="pt-10 pb-64 lg:pb-96 lg:text-2xl motion-safe:animate-fade-in">
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-4 py-3 underline underline-offset-4"
        >
          オンラインストアを見る
          <ExternalMark />
        </a>
      </div>
    </main>
  )
}
