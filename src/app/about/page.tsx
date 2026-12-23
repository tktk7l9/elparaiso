import type { Metadata } from 'next'
import { Headline } from 'src/components/Headline'
import { PageTitle } from 'src/components/PageTitle'
import { About } from 'src/components/About'

export const metadata: Metadata = {
  title: 'about',
  description:
    '2021年より発足したコミュニティブランド EL PARAISO について。スペイン語で「楽園」を意味する名前の由来と、染めやプリント、グラフィックで表現するテーマを紹介します。',
}

export default function AboutPage() {
  return (
    <main className="text-center">
      <Headline />
      <PageTitle>about</PageTitle>
      <About />
    </main>
  )
}
