import type { Metadata } from 'next'
import { Headline } from 'src/components/Headline'
import { Contact } from 'src/components/Contact'

export const metadata: Metadata = {
  title: 'contact',
  description:
    'EL PARAISO へのお問い合わせフォーム。シーディング、海外からの注文、卸、プレスなど、注文に関する問い合わせを受け付けています。',
}

export default function ContactPage() {
  return (
    <main className="text-center">
      <Headline />
      <Contact />
    </main>
  )
}
