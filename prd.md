
9. Studio Shop (documented after the first release)
The public site also carries /shop, a minimal product catalogue built on the same platform as the rest of the site.

- Data: a products table (title, slug, summary, description, image, current price, currency, status, on-sale flag, soft delete, display order). Row-level security exposes only rows where status = 'published', is_on_sale = true and is_deleted = false, and the public role holds SELECT only. Products are managed by the studio owner.
- Ordering: buyers order on WhatsApp. Bank transfer appears only when the studio enables and confirms its bank details in the checkout settings.
- Surface: /shop lists on-sale products with price and a checkout action. When nothing is on sale the page says so and offers direct WhatsApp contact instead.
- Navigation: the shop is linked from the footer, not the primary navigation, and the page is noindex while the catalogue is empty.
- Not included: card payments, shipping calculation and order tracking.