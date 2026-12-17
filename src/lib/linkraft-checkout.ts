export type CheckoutMethod = 'BANK_TRANSFER' | 'WHATSAPP';
export type Selection = { itemId: string; qty: number };
export type Receipt = {
  reference: string; transferId?: string; amountClaimed: string; customerName?: string; customerEmail?: string; note?: string;
};

const origins = new Set(['https://linkraft.91bs.cn', 'https://pre-linkraft.nameslink.com', 'https://linkraft.nameslink.com']);
const referencePattern = /^LRF-[2-9A-HJ-NP-Z]{8}$/;

export function selectionKey(selections: Selection[]) {
  return JSON.stringify(selections.map(({ itemId, qty }) => [itemId, qty]));
}

export function whatsappLink(number: string, message?: string): string {
  const digits = number.replace(/[ ()-]/g, '');
  if (!/^\+[1-9]\d{6,14}$/.test(digits)) throw new Error('Invalid WhatsApp number');
  const link = new URL('https://wa.me/' + digits.slice(1));
  if (message) link.searchParams.set('text', message);
  return link.href;
}

export function createCheckout(apiOrigin: string, bizId: string) {
  const prefix = apiOrigin + '/openapi/public/v1/checkout/';
  const key = 'linkraft:checkout:reference:' + bizId;

  async function post(path: string, body: Record<string, unknown>) {
    if (!origins.has(apiOrigin) || !/^[\w-]{1,64}$/.test(bizId)) throw new Error('Checkout unavailable');
    const res = await fetch(prefix + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'omit',
      cache: 'no-store', body: JSON.stringify({ ...body, bizId }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error('Checkout request failed (' + res.status + ')');
    return res.json();
  }
  return {
    async order(method: CheckoutMethod, selections: Selection[], customer: {customerName?: string; address?: string; note?: string} = {}) {
      const result = await post('order', {method, selections, ...customer});
      if (method === 'WHATSAPP' && typeof result.message !== 'string') throw new Error('Order message unavailable');
      if (method === 'BANK_TRANSFER') {
        if (!referencePattern.test(result.reference)) throw new Error('Invalid reference');
        try {
          sessionStorage.setItem(key + ':' + selectionKey(selections), result.reference);
          sessionStorage.setItem(key, result.reference);
        } catch { /* still display from response */ }
      }
      return result as { message?: string; reference?: string; amountTotal: number; currency: string };
    },
    savedReference(selections: Selection[] = []) {
      try {
        const ref = sessionStorage.getItem(selections.length ? key + ':' + selectionKey(selections) : key);
        return ref && referencePattern.test(ref) ? ref : '';
      } catch { return ''; }
    },
    async receipt(report: Receipt, website = '') {
      const result = await post('receipt', { ...report, website });
      if (result.success !== true) throw new Error('Payment report was not accepted');
    },
    event(type: 'CLICK' | 'METHOD_SELECT', method?: CheckoutMethod) {
      void post('event', {type, method}).catch(() => undefined);
    },
  };
}