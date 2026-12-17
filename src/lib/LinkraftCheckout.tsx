import React, { useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { bankForMerchantReview, confirmedBank } from './bank-card';
import type { BankCard } from './bank-card';
import { createCheckout, selectionKey, whatsappLink } from './linkraft-checkout';
import type { CheckoutMethod, Selection } from './linkraft-checkout';
import settings from './linkraft-checkout-settings.json';

const copy = {
  review: 'Please review these bank details and confirm in the site conversation.',
  soon: 'Payments coming soon', buy: 'Buy', whatsapp: 'Order on WhatsApp', bank: 'Bank transfer',
  contact: 'Contact on WhatsApp', holder: 'Account holder', bankName: 'Bank', account: 'Account number',
  currency: 'Currency', copy: 'Copy', transfer: 'Use your reference in the transfer description.',
  reference: 'Reference', amount: 'Amount transferred', name: 'Your name (optional)', email: 'Email (optional)',
  note: 'Note (optional)', paid: 'I have transferred', transferId: 'Bank transaction ID (optional)', received: 'Report received. The seller will verify the transfer against their bank statement.',
  error: 'The request could not be completed. Please try again.', empty: 'Contact the seller for help with your transfer.',
  waitForReference: 'Wait for a payment reference before transferring.', retry: 'Retry',
  preview: 'Live orders and payment reports are available on the published site.', total: 'Total',
};
type Words = typeof copy;
const transferAmountPattern = /^[0-9]{1,12}(?:\.[0-9]{1,4})?$/;
type Props = { apiOrigin: string; selections: Selection[]; labels?: Partial<Words>; contact?: ReactNode };

type CatalogProduct = { id: string | number; status: string; is_on_sale: boolean; is_deleted: boolean };

export function ProductCheckout({ product, quantity = 1, ...checkout }: Omit<Props, 'selections'> & {
  product: CatalogProduct; quantity?: number;
}) {
  if (product.status !== 'published' || product.is_on_sale !== true || product.is_deleted !== false) return null;
  if (typeof product.id !== 'string' && !Number.isSafeInteger(product.id)) return null;
  const itemId = String(product.id);
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(itemId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return null;
  return <Checkout {...checkout} selections={[{ itemId, qty: quantity }]} />;
}

function MerchantBankReview({ t }: { t: Words }) {
  const [draft, setDraft] = useState<BankCard | null>(null);
  useEffect(() => {
    let mounted = true;
    void bankForMerchantReview().then(card => { if (mounted) setDraft(card); });
    return () => { mounted = false; };
  }, []);
  return draft && <aside>
    <p>{t.review}</p><dl>
      <dt>{t.holder}</dt><dd>{draft.accountName}</dd>
      <dt>{t.bankName}</dt><dd>{draft.bankName}</dd>
      <dt>{t.account}</dt><dd><bdi>{draft.accountNumber}</bdi></dd>
      <dt>{t.currency}</dt><dd>{draft.currency}</dd>
      {draft.swift && <><dt>SWIFT</dt><dd>{draft.swift}</dd></>}
    </dl>
  </aside>;
}

export default function Checkout(props: Props) {
  return <>
    {import.meta.env.DEV && import.meta.hot && <MerchantBankReview t={{ ...copy, ...props.labels }} />}
    <BuyerCheckout key={selectionKey(props.selections)} {...props} />
  </>;
}

function BuyerCheckout({ apiOrigin, selections, labels, contact }: Props) {
  const t = { ...copy, ...labels };
  const [api] = useState(() => createCheckout(apiOrigin, settings.siteId));
  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState<CheckoutMethod>();
  const [reference, setReference] = useState(() => api.savedReference(selections) || '');
  const [amount, setAmount] = useState('');
  const [total, setTotal] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [received, setReceived] = useState(false);
  const bank = confirmedBank();
  const wa = (settings.methods as { WHATSAPP?: { enabled: boolean; phone: string } }).WHATSAPP;
  const hasProducts = selections.length > 0;
  const live = !(import.meta.env.DEV && import.meta.hot);
  const showBank = bank && (!hasProducts || method === 'BANK_TRANSFER');
  const canSubmitReceipt = live && !busy && Boolean(reference) && transferAmountPattern.test(amount) && Number(amount) > 0;
  const contactLink = wa?.enabled && (
    <a href={whatsappLink(wa.phone)} target={live ? undefined : '_blank'} rel="noopener noreferrer">
      {t.contact}
    </a>
  );

  async function choose(next: CheckoutMethod) {
    if (busy) return;
    setMethod(next);
    setError(false);
    setReceived(false);
    if (!live) return;
    api.event('METHOD_SELECT', next);
    setBusy(true);
    try {
      const order = await api.order(next, selections);
      if (next === 'WHATSAPP' && wa && order.message) {
        window.location.assign(whatsappLink(wa.phone, order.message));
      } else if (next === 'BANK_TRANSFER' && order.reference) {
        setReference(order.reference);
        setAmount(String(order.amountTotal));
        setTotal(order.currency + ' ' + order.amountTotal);
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  async function report(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canSubmitReceipt) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError(false);
    try {
      const transferId = String(data.get('transferId') || '').trim();
      await api.receipt({ reference, transferId: transferId || undefined, amountClaimed: amount, customerName: String(data.get('name') || ''),
        customerEmail: String(data.get('email') || ''), note: String(data.get('note') || '') }, String(data.get('website') || ''));
      setReceived(true);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  const copyButton = (value: string) => <button type="button" onClick={() =>
    navigator.clipboard?.writeText(value).catch(() => setError(true))}>{t.copy}</button>;
  if (!wa?.enabled && !bank) return 'lastChange' in settings ? null : <p>{t.soon}</p>;
  if (hasProducts && !open) return <button type="button" onClick={() => {
    setOpen(true);
    if (live) api.event('CLICK');
    if (bank && reference) setMethod('BANK_TRANSFER');
  }}>{t.buy}</button>;

  return <section>
    {hasProducts && live && wa?.enabled && <button type="button" disabled={busy} onClick={() => choose('WHATSAPP')}>{t.whatsapp}</button>}
    {hasProducts && bank && <button type="button" disabled={busy} onClick={() => choose('BANK_TRANSFER')}>{t.bank}</button>}
    {(!live || !hasProducts || (error && method === 'WHATSAPP')) && contactLink}
    {showBank && <div>
      <dl>
        <dt>{t.holder}</dt><dd>{bank.accountName}</dd>
        <dt>{t.bankName}</dt><dd>{bank.bankName}</dd>
        <dt>{t.account}</dt><dd><bdi>{bank.accountNumber}</bdi> {copyButton(bank.accountNumber)}</dd>
        <dt>{t.currency}</dt><dd>{bank.currency}</dd>
        {bank.swift && <><dt>SWIFT</dt><dd>{bank.swift}</dd></>}
      </dl>
      {reference && <p>{bank.instructions || t.transfer}</p>}
      {live && hasProducts && !reference && <p>{t.waitForReference}
        {hasProducts && error && <button type="button" disabled={busy} onClick={() => choose('BANK_TRANSFER')}>{t.retry}</button>}
      </p>}
      {!hasProducts && !reference && <p>{bank.instructions} {t.empty} {contact}</p>}
      {total && <p>{t.total} {total}</p>}
      {reference && <p>{t.reference} <bdi>{reference}</bdi> {copyButton(reference)}</p>}
      {(hasProducts || reference) && (received ? <p role="status">{t.received}</p> : <form onSubmit={report}>
        <label>{t.transferId}<input name="transferId" maxLength={120} /></label>
        <label>{t.amount}<input required inputMode="decimal" pattern={transferAmountPattern.source} value={amount} onChange={e => setAmount(e.target.value)} /></label>
        <label>{t.name}<input name="name" maxLength={120} /></label>
        <label>{t.email}<input name="email" type="email" maxLength={254} /></label>
        <label>{t.note}<textarea name="note" maxLength={1000} /></label>
        <input name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
        <button disabled={!canSubmitReceipt} type="submit">{t.paid}</button>
      </form>)}
    </div>}
    {!live && (hasProducts || reference) && <p>{t.preview}</p>}
    {error && <p role="alert">{t.error} {method === 'BANK_TRANSFER' && contact}</p>}
  </section>;
}