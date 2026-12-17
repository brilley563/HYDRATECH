import { useEffect, useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { PageMeta } from '@/components/common/PageMeta';
import { PageIntro } from '@/components/generated/PageIntro';
import { SITE } from '@/data/studio';
import {
  fetchOnSaleProducts,
  formatPrice,
  type ShopProduct,
} from '@/data/products';
import Checkout, { ProductCheckout } from '@/lib/LinkraftCheckout';

const API_ORIGIN = 'https://linkraft.nameslink.com';

export default function Shop() {
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    fetchOnSaleProducts()
      .then((rows) => {
        if (!active) return;
        setProducts(rows);
        setState('ready');
      })
      .catch(() => {
        if (active) setState('error');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageMeta
        title="Shop | HYDRATECH"
        description="Products available directly from the HYDRATECH studio, ordered on WhatsApp or paid by bank transfer."
        noindex={products.length === 0}
      />
      <div className="mx-auto w-full max-w-[1500px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <PageIntro
          title="Studio shop."
          lede="Products released by the studio. Buyers order on WhatsApp, and bank transfer is shown once the studio confirms its account details."
        />

        {state === 'loading' ? (
          <p className="mt-10 text-sm text-paper/50" role="status">
            Loading products…
          </p>
        ) : null}

        {state === 'error' ? (
          <div className="mt-10 border border-ink-line p-6">
            <p className="font-display text-2xl">The shop could not be loaded.</p>
            <p className="mt-2 max-w-[48ch] text-sm text-paper/60">
              Please try again later, or reach the studio directly on{' '}
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-1.5 link-underline"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE.phone}
              </a>{' '}
              or{' '}
              <a
                href={SITE.emailHref}
                className="inline-flex items-center gap-1.5 link-underline"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE.email}
              </a>
              .
            </p>
          </div>
        ) : null}

        {state === 'ready' && products.length === 0 ? (
          <div className="mt-10 border border-ink-line p-6 sm:p-8">
            <p className="font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">
              Order directly from the studio.
            </p>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-paper/60">
              The catalog is connected but no product is published for sale. Once
              a product goes on sale it appears here with its price and purchase
              action. For a custom job, contact the studio directly.
            </p>
            <div className="checkout-ui mt-6">
              <Checkout apiOrigin={API_ORIGIN} selections={[]} />
            </div>
          </div>
        ) : null}

        {state === 'ready' && products.length > 0 ? (
          <ul className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-12">
            {products.map((product) => (
              <li key={product.id} className="min-w-0">
                {product.imageUrl ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-soft">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : null}
                <h2 className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">
                  {product.title}
                </h2>
                <p className="mt-1 text-sm font-semibold text-ice">
                  {formatPrice(product.price, product.currency)}
                </p>
                {product.summary ? (
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-paper/60">
                    {product.summary}
                  </p>
                ) : null}
                <div className="checkout-ui mt-5">
                  <ProductCheckout
                    product={product}
                    quantity={1}
                    apiOrigin={API_ORIGIN}
                  />
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
}