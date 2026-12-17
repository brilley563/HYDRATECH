import { useEffect, useState } from 'react';
import {
  fetchArticleBySlug,
  fetchArticles,
  fetchProjectBySlug,
  fetchProjects,
} from '@/data/content';
import { ARTICLES, PROJECTS } from '@/data/studio';
import type { Article, Project } from '@/types/studio';

export function useArticles(): Article[] {
  const [articles, setArticles] = useState<Article[]>(ARTICLES);

  useEffect(() => {
    let active = true;
    fetchArticles()
      .then((rows) => {
        if (active && rows.length) setArticles(rows);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  return articles;
}

export function useArticle(slug: string | undefined): Article | undefined {
  const [article, setArticle] = useState<Article | undefined>(() =>
    ARTICLES.find((item) => item.slug === slug),
  );

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setArticle(ARTICLES.find((item) => item.slug === slug));
    fetchArticleBySlug(slug)
      .then((row) => {
        if (active && row) setArticle(row);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [slug]);

  return article;
}

export function useProjects(): Project[] {
  const [projects, setProjects] = useState<Project[]>(PROJECTS);

  useEffect(() => {
    let active = true;
    fetchProjects()
      .then((rows) => {
        if (active && rows.length) setProjects(rows);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  return projects;
}

export function useProject(slug: string | undefined): Project | undefined {
  const [project, setProject] = useState<Project | undefined>(() =>
    PROJECTS.find((item) => item.slug === slug),
  );

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setProject(PROJECTS.find((item) => item.slug === slug));
    fetchProjectBySlug(slug)
      .then((row) => {
        if (active && row) setProject(row);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [slug]);

  return project;
}