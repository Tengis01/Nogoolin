import Image from 'next/image';
import Link from 'next/link';
import { fetchActiveCategories, fetchFeaturedProducts } from '@/lib/api/public';
import { ProductGrid } from './product-grid';

// Brand illustrations, not a second copy of the published product list.
const illustrations = new Set(['burhan', 'tangad', 'huj', 'tahil', 'beleg']);

export async function HomeCatalog() {
  const [categories, products] = await Promise.allSettled([
    fetchActiveCategories(),
    fetchFeaturedProducts(),
  ]);
  const featured = products.status === 'fulfilled' ? products.value : [];
  return (
    <>
      {categories.status === 'fulfilled' && categories.value.length > 0 && (
        <section aria-labelledby="home-categories">
          <h2 id="home-categories">Ангилал</h2>
          <div className="home-categories">
            {categories.value.map(({ id, slug, name }) => {
              const photo = featured.find(item => item.category_id === id)?.images?.[0];
              const src = illustrations.has(slug) ? `/store/${slug}.webp` : photo?.image_url;
              return (
                <Link key={id} href={{ pathname: '/products', query: { category: slug } }} prefetch={false}>
                  <Image src={src || '/store/mark.svg'} alt="" width={180} height={155} sizes="(max-width: 600px) 128px, 200px" />
                  {name}
                </Link>
              );
            })}
          </div>
        </section>
      )}
      {featured.length > 0 && (
        <section aria-labelledby="home-products">
          <h2 id="home-products">Онцлох бүтээгдэхүүн</h2>
          <ProductGrid products={featured} priority={false} />
        </section>
      )}
      {(categories.status === 'rejected' || products.status === 'rejected') && (
        <section className="home-retry" role="status">
          Каталогийн мэдээллийг бүрэн ачаалж чадсангүй. <a href="/">Дахин оролдох</a>
        </section>
      )}
    </>
  );
}
