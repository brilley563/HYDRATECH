import { createLeadSubmission, getSiteLeadContext } from './lead-client';
import type { LeadOptions } from './lead-client';

type Definition = {
  formKey: string;
  title: string;
  pagePath: string;
  fields: { name: string; label: string; required?: boolean }[];
  databaseOptOut?: boolean;
};

function textValue(data: FormData, name: string): string {
  const values = data.getAll(name);
  if (values.some(value => typeof value !== 'string')) throw new Error('Expected text fields.');
  return values.join(', ');
}

export function defineLeadForm(definition: Definition) {
  return {
    ...definition,
    // Keep one handler per mounted form so an unchanged retry reuses the original receipt ID.
    createHandler(backendUrl: string, options: LeadOptions = {}) {
      let previous: { signature: string; attempt: ReturnType<typeof createLeadSubmission> } | undefined;
      return {
        submit(data: FormData, locale?: string) {
          const formData = definition.fields.map(({ name, label, required }) => {
            const value = textValue(data, name);
            if (required && !value.trim()) throw new Error('Missing required field.');
            return { name, label, value };
          });
          const form = { formKey: definition.formKey, formTitle: definition.title, locale,
            formData, website: textValue(data, 'website') };
          const signature = JSON.stringify(form);
          if (previous?.signature !== signature) {
            const context = getSiteLeadContext(backendUrl);
            const attempt = createLeadSubmission(context, form,
              definition.databaseOptOut ? { ...options, saveToDatabase: undefined } : options);
            previous = { signature, attempt };
          }
          return previous.attempt.submit();
        },
        reset() { previous = undefined; },
      };
    },
  };
}