export type LeadContext = {
  endpoint: string;
  bizId: string;
  instanceName?: string;
};

export type LeadField = { name: string; label: string; value: string };

export type LeadForm = {
  formKey: string;
  formTitle: string;
  locale?: string;
  formData: LeadField[];
  website?: string;
};

export type LeadPayload = LeadForm & {
  schemaVersion: 1;
  bizId: string;
  instanceName: string;
  submissionId: string;
  pageUrl: string;
  website: string;
};

export type LeadResult = {
  submissionId: string;
  notification: 'accepted' | 'failed';
  notificationError?: string;
  archive: 'not_requested' | 'saved' | 'failed';
};

export type LeadSubmission = {
  submissionId: string;
  submit: () => Promise<LeadResult>;
};

export type LeadOptions = {
  pageUrl?: string;
  fetcher?: typeof fetch;
  timeoutMs?: number;
  // Use only the generated site's existing Supabase domain function.
  // It must resolve on a durable save and reject on failure.
  saveToDatabase?: (payload: LeadPayload) => Promise<void>;
};

export class LeadConfigurationError extends Error {
  constructor() {
    super('Lead notifications are not configured for this site.');
    this.name = 'LeadConfigurationError';
  }
}

function requiredText(value: unknown, maxLength: number): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;
}

function identifier(value: unknown): value is string {
  return requiredText(value, 64) && /^[A-Za-z0-9_-]+$/.test(value);
}

const submissionPath = '/openapi/public/v1/leads/submissions';
const stagingEndpoint = 'https://linkraft.91bs.cn' + submissionPath;
const productionEndpoint = 'https://linkraft.nameslink.com' + submissionPath;

export function getSiteLeadContext(backendUrl?: string | null): LeadContext {
  const site = typeof window === 'undefined' ? undefined
    : (window as Window & { __CONFIG__?: { siteId?: string } }).__CONFIG__;
  if (!identifier(site?.siteId)) throw new LeadConfigurationError();
  let endpoint = productionEndpoint;
  try {
    const url = new URL(backendUrl?.trim() ?? '');
    if (url.protocol === 'https:' && url.host === 'pre-baas-intl-api.website.xin') {
      endpoint = stagingEndpoint;
    }
  } catch {
    // A missing or unresolved backend URL uses the production route.
  }
  return { endpoint, bizId: site.siteId };
}

function resolveEndpoint(context: LeadContext): string {
  if (!identifier(context.bizId)
    || (context.instanceName !== undefined && (typeof context.instanceName !== 'string' || context.instanceName.length > 255))
    || (context.endpoint !== stagingEndpoint && context.endpoint !== productionEndpoint)) {
    throw new LeadConfigurationError();
  }
  return context.endpoint;
}

function failureCode(status: number, value: unknown): string {
  if (status === 403 && value && typeof value === 'object'
    && 'code' in value && value.code === 'LEAD_ORIGIN_NOT_ALLOWED') {
    return 'LEAD_ORIGIN_NOT_ALLOWED';
  }
  if (status === 429) return 'LEAD_RATE_LIMITED';
  if (status === 409) return 'LEAD_IDEMPOTENCY_CONFLICT';
  if (status === 400) return 'LEAD_INVALID_REQUEST';
  return 'LEAD_UNAVAILABLE';
}

/** One instance represents one logical submission, including all retries. */
export function createLeadSubmission(
  context: LeadContext,
  form: LeadForm,
  options: LeadOptions = {},
): LeadSubmission {
  const endpoint = resolveEndpoint(context);
  const names = new Set<string>();
  if (!identifier(form.formKey) || !requiredText(form.formTitle, 120)
    || (form.locale !== undefined && (typeof form.locale !== 'string' || form.locale.length > 35))
    || !Array.isArray(form.formData)
    || form.formData.length < 1 || form.formData.length > 20
    || form.formData.some((field) => {
      if (!field || !identifier(field.name) || !requiredText(field.label, 100)
        || typeof field.value !== 'string' || field.value.length > 5000 || names.has(field.name)) return true;
      names.add(field.name);
      return false;
    }) || !form.formData.some((field) => field.value.trim().length > 0)
    || (form.website !== undefined && (typeof form.website !== 'string' || form.website !== ''))) {
    throw new Error('Invalid lead form.');
  }
  // Queries and fragments can contain personal data; do not forward them.
  const source = new URL(options.pageUrl ?? window.location.href);
  const pageUrl = `${source.origin}${source.pathname}`;
  if (source.protocol !== 'https:' || source.username || source.password || pageUrl.length > 2048) {
    throw new Error('Invalid form page URL.');
  }
  const submissionId = globalThis.crypto.randomUUID();
  const payload: LeadPayload = {
    schemaVersion: 1,
    bizId: context.bizId!,
    instanceName: context.instanceName ?? '',
    submissionId,
    formKey: form.formKey,
    formTitle: form.formTitle,
    pageUrl,
    locale: form.locale,
    formData: form.formData.map(({ name, label, value }) => ({ name, label, value })),
    website: form.website ?? '',
  };
  const body = JSON.stringify(payload);
  if (new TextEncoder().encode(body).length > 32768) throw new Error('Lead form is too large.');

  const fetcher = options.fetcher ?? fetch;
  const saveToDatabase = options.saveToDatabase;
  const timeoutMs = options.timeoutMs ?? 15000;
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new Error('Invalid request timeout.');
  let accepted = false;
  let saved = false;
  let notificationError: string | undefined;
  let inFlight: Promise<LeadResult> | undefined;

  async function notify(): Promise<void> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetcher(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        credentials: 'omit',
        redirect: 'error',
        referrerPolicy: 'origin',
        signal: controller.signal,
      });
      const value: unknown = await response.json().catch(() => undefined);
      const envelope = value as { code?: unknown; data?: { submissionId?: unknown; status?: unknown } } | undefined;
      if (response.status === 202 && envelope?.code === '200'
        && envelope.data?.status === 'ACCEPTED' && envelope.data?.submissionId === submissionId) {
        accepted = true;
        notificationError = undefined;
      } else {
        notificationError = failureCode(response.status, value);
      }
    } catch {
      // A timeout is an unknown server outcome. Retain the exact request for retry.
      notificationError = 'LEAD_NETWORK_ERROR';
    } finally {
      clearTimeout(timer);
    }
  }

  async function archive(): Promise<void> {
    if (!saveToDatabase) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      // Give the domain function a copy; it must not change the notification request.
      await Promise.race([
        saveToDatabase(JSON.parse(body) as LeadPayload),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error('Archive timeout.')), timeoutMs);
        }),
      ]);
      saved = true;
    } catch {
      saved = false;
    } finally {
      clearTimeout(timer);
    }
  }

  async function run(): Promise<LeadResult> {
    await Promise.all([
      accepted ? Promise.resolve() : notify(),
      saved || !saveToDatabase ? Promise.resolve() : archive(),
    ]);
    return {
      submissionId,
      notification: accepted ? 'accepted' : 'failed',
      notificationError,
      archive: !saveToDatabase ? 'not_requested' : saved ? 'saved' : 'failed',
    };
  }

  return {
    submissionId,
    submit() {
      if (inFlight) return inFlight;
      inFlight = run().finally(() => { inFlight = undefined; });
      return inFlight;
    },
  };
}