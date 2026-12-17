import { supabase } from '@/lib/supabase';
import type { LeadPayload } from '@/lib/linkraft-forms/lead-client';
import type { InquiryInput } from '@/types/studio';

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export function validateInquiry(input: InquiryInput): string | null {
  if (!input.name.trim()) return 'Please add your name.';
  if (!EMAIL_RE.test(input.email.trim()))
    return 'Please add a valid email address.';
  if (!input.message.trim() || input.message.trim().length < 10)
    return 'Please describe the project in a sentence or two.';
  return null;
}

export async function submitProjectInquiry(
  input: InquiryInput,
  sourcePath: string,
): Promise<string> {
  const contact = [input.email.trim(), input.phone.trim()]
    .filter(Boolean)
    .join(' · ')
    .slice(0, 200);

  const content = [
    input.company.trim() ? `Company: ${input.company.trim()}` : '',
    input.service ? `Service: ${input.service}` : '',
    input.budget ? `Budget: ${input.budget}` : '',
    input.message.trim(),
  ]
    .filter(Boolean)
    .join('\n');

  const { data, error } = await supabase.rpc('submit_public_inquiry', {
    p_name: input.name.trim(),
    p_contact: contact,
    p_content: content.slice(0, 3900),
    p_source_path: sourcePath.slice(0, 1024),
  });

  if (error) throw new Error(error.message);

  const row = data as { id?: string } | null;
  if (!row?.id) throw new Error('The inquiry was not confirmed.');
  return row.id;
}



export async function archiveInquiryFromLead(payload: LeadPayload): Promise<void> {
  const value = (name: string) =>
    payload.formData.find((field) => field.name === name)?.value.trim() ?? '';

  const contact = [value('email'), value('phone')]
    .filter(Boolean)
    .join(' · ')
    .slice(0, 200);

  const content = [
    value('company') ? `Company: ${value('company')}` : '',
    value('service') ? `Service: ${value('service')}` : '',
    value('budget') ? `Budget: ${value('budget')}` : '',
    value('message'),
    `Reference: ${payload.submissionId}`,
  ]
    .filter(Boolean)
    .join('\n')
    .slice(0, 3900);

  const { error } = await supabase.rpc('submit_public_inquiry', {
    p_name: value('name').slice(0, 100),
    p_contact: contact,
    p_content: content,
    p_source_path: '/contact',
  });

  if (error) throw new Error(error.message);
}