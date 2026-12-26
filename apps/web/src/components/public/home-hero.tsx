import Image from 'next/image';
import Link from 'next/link';
import './home-hero.css';

export function HomeHero() {
  return (
    <section className="khoymor">
      <div className="store-wrap">
        <div className="khoymor-art" aria-hidden="true">
          <svg viewBox="0 0 600 165" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path opacity=".45" d="M300 33 C170 33 160 97 45 71 C-16 53 87 15 174 54 L347 121 C421 155 179 155 253 121 L426 54 C513 15 616 53 555 71 C440 97 430 33 300 33Z" />
            <g fill="var(--n-bg1)"><path d="M202 47v13a98 23 0 0 0 196 0V47"/><ellipse cx="300" cy="47" rx="98" ry="23"/><path d="M213 27v15a87 21 0 0 0 174 0V27"/><ellipse cx="300" cy="27" rx="87" ry="21"/></g>
          </svg>
          <Image src="/store/tara.webp" alt="" width={652} height={960} sizes="(max-width: 760px) 135px, 242px" priority fetchPriority="high" />
        </div>
        <div className="khoymor-copy">
          <h1>Ариун эд зүйлсийг утга учиртай нь сонгоё</h1>
          <p>Бурхан шүтээн, тангад зураг, хүж ба хүжийн савны материал, хийц, хэрэглэх заавартай танилцаарай.</p>
          <div>
            <Link href="/products">Бүтээгдэхүүн үзэх</Link>
            <a href="#faq">Түгээмэл асуултууд</a>
          </div>
        </div>
      </div>
    </section>
  );
}
