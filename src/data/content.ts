import { ARTICLES, PROJECTS } from '@/data/studio';
import { supabase } from '@/lib/supabase';
import type { Article, Project } from '@/types/studio';

interface PostRow {
  title: string;
  slug: string | null;
  summary: string | null;
  content: string | null;
  featured_image_url: string | null;
  published_at: string | null;
  category_id: string | null;
}

interface CategoryRow {
  id: string;
  name: string;
}

interface CaseRow {
  title: string;
  slug: string | null;
  summary: string | null;
  content: string | null;
  featured_image_url: string | null;
}

function toParagraphs(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function formatDate(value: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function readingTime(value: string | null): string {
  const words = (value ?? '').trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(2, Math.round(words / 200) + 2);
  return `${minutes} min read`;
}

function caseCategory(content: string | null, fallback: string): string {
  return (content ?? '').match(/Category:\s*([A-Za-z]+)/)?.[1] ?? fallback;
}

export async function fetchArticles(): Promise<Article[]> {
  try {
    const { data, error } = await supabase
      .from('posts')
      .select(
        'title,slug,summary,content,featured_image_url,published_at,category_id',
      )
      .eq('status', 'published')
      .eq('is_deleted', false)
      .order('published_at', { ascending: false });

    if (error || !data?.length) return ARTICLES;

    const { data: categories } = await supabase
      .from('post_categories')
      .select('id,name')
      .eq('is_deleted', false);

    const categoryMap = new Map<string, string>(
      ((categories ?? []) as CategoryRow[]).map((row) => [row.id, row.name]),
    );

    return (data as PostRow[])
      .filter((row) => row.slug)
      .map((row, index) => {
        const fallback = ARTICLES.find((item) => item.slug === row.slug) ?? ARTICLES[index % ARTICLES.length];
        return {
          slug: row.slug as string,
          title: row.title,
          category:
            (row.category_id && categoryMap.get(row.category_id)) || 'Studio',
          date: formatDate(row.published_at),
          readingTime: readingTime(row.content),
          excerpt: row.summary ?? '',
          imageSrc: row.featured_image_url || fallback.imageSrc,
          imageAlt: row.title,
          content: toParagraphs(row.content),
        };
      });
  } catch {
    return ARTICLES;
  }
}

export async function fetchArticleBySlug(
  slug: string,
): Promise<Article | undefined> {
  try {
    const { data, error } = await supabase
      .from('posts')
      .select(
        'title,slug,summary,content,featured_image_url,published_at,category_id',
      )
      .eq('status', 'published')
      .eq('is_deleted', false)
      .eq('slug', slug)
      .maybeSingle();

    if (error || !data) return ARTICLES.find((item) => item.slug === slug);

    const row = data as PostRow;
    let category = 'Studio';
    if (row.category_id) {
      const { data: categoryRow } = await supabase
        .from('post_categories')
        .select('id,name')
        .eq('id', row.category_id)
        .eq('is_deleted', false)
        .maybeSingle();
      category = (categoryRow as CategoryRow | null)?.name ?? category;
    }

    const fallback = ARTICLES.find((item) => item.slug === slug);
    return {
      slug: row.slug ?? slug,
      title: row.title,
      category,
      date: formatDate(row.published_at),
      readingTime: readingTime(row.content),
      excerpt: row.summary ?? '',
      imageSrc: row.featured_image_url || fallback?.imageSrc || '',
      imageAlt: row.title,
      content: toParagraphs(row.content),
    };
  } catch {
    return ARTICLES.find((item) => item.slug === slug);
  }
}

export async function fetchProjects(): Promise<Project[]> {
  try {
    const { data, error } = await supabase
      .from('cases')
      .select('title,slug,summary,content,featured_image_url')
      .eq('status', 'published')
      .eq('is_deleted', false)
      .order('display_order', { ascending: true });

    if (error || !data?.length) return PROJECTS;

    return (data as CaseRow[])
      .filter((row) => row.slug)
      .map((row) => {
        const fallback =
          PROJECTS.find((item) => item.slug === row.slug) ?? PROJECTS[0];
        return {
          slug: row.slug as string,
          title: row.title,
          summary: row.summary ?? '',
          imageSrc: row.featured_image_url || fallback.imageSrc,
          imageAlt: row.title,
          meta: fallback.meta,
          category: caseCategory(row.content, fallback.category),
          content: toParagraphs(row.content),
          illustrative: true,
        };
      });
  } catch {
    return PROJECTS;
  }
}

export async function fetchProjectBySlug(
  slug: string,
): Promise<Project | undefined> {
  try {
    const { data, error } = await supabase
      .from('cases')
      .select('title,slug,summary,content,featured_image_url')
      .eq('status', 'published')
      .eq('is_deleted', false)
      .eq('slug', slug)
      .maybeSingle();

    if (error || !data) return PROJECTS.find((item) => item.slug === slug);

    const row = data as CaseRow;
    const fallback = PROJECTS.find((item) => item.slug === slug);
    return {
      slug: row.slug ?? slug,
      title: row.title,
      summary: row.summary ?? '',
      imageSrc: row.featured_image_url || fallback?.imageSrc || '',
      imageAlt: row.title,
      meta: fallback?.meta ?? '',
      category: caseCategory(row.content, fallback?.category ?? 'Studio'),
      content: toParagraphs(row.content),
      illustrative: true,
    };
  } catch {
    return PROJECTS.find((item) => item.slug === slug);
  }
}