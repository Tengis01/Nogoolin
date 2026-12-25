import Link from 'next/link';
import { Storefront } from '@/components/public/storefront';
import { HomeHero } from '@/components/public/home-hero';
import { HomeCatalog } from '@/components/public/home-catalog';
import { Faq } from '@/components/public/faq';

export default function HomePage() {
  return (
    <Storefront>
      <main>
        <HomeHero />
        <div id="catalog" className="store-wrap home-links">
          <HomeCatalog />
          <section className="home-guide">
            <h2>Танин мэдэхүй</h2>
            <p>Хийдэд анх очихдоо юу асуух вэ? Гэрийнхнийхээ захисан эдлэлийг хэрхэн таних вэ?</p>
            <Link href="/learn">Асуулт, хариулт унших</Link>
          </section>
          <Faq />
        </div>
      </main>
    </Storefront>
  );
}
