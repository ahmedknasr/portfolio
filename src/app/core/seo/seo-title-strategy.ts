import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import {
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  TitleStrategy,
} from '@angular/router';

export const SITE_URL: string = 'https://ahmedknasr.github.io/portfolio/';
export const SITE_NAME: string = 'Ahmed Khaled Nasr - Full Stack Developer';
export const DEFAULT_TITLE: string =
  'Ahmed Khaled Nasr (@ahmedknasr) - Full Stack Developer | Angular & TypeScript Expert';
export const DEFAULT_DESCRIPTION: string =
  'ahmedknasr - Experienced Full Stack Developer specializing in Angular, TypeScript, and modern web technologies. Building scalable, performant web applications with clean code and best practices.';

/**
 * Sets the page title, description, canonical URL and Open Graph / Twitter
 * tags for every navigation, so each prerendered page gets its own tags.
 * Routes provide `title` and `data.description`.
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title: Title = inject(Title);
  private readonly meta: Meta = inject(Meta);
  private readonly document: Document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle: string | undefined = this.buildTitle(snapshot);
    const title: string = pageTitle
      ? `${pageTitle} | ${SITE_NAME}`
      : DEFAULT_TITLE;
    const description: string =
      this.findDescription(snapshot.root) ?? DEFAULT_DESCRIPTION;
    const url: string = this.buildCanonicalUrl(snapshot.root);

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:url', content: url });
    this.setCanonical(url);
  }

  private findDescription(route: ActivatedRouteSnapshot): string | undefined {
    let current: ActivatedRouteSnapshot | null = route;
    let description: string | undefined;
    while (current) {
      description =
        (current.data['description'] as string | undefined) ?? description;
      current = current.firstChild;
    }
    return description;
  }

  /** GitHub Pages serves prerendered routes as directories, so URLs end with a slash. */
  private buildCanonicalUrl(route: ActivatedRouteSnapshot): string {
    const segments: string[] = [];
    let current: ActivatedRouteSnapshot | null = route;
    while (current) {
      segments.push(
        ...current.url.map((segment: { path: string }) => segment.path)
      );
      current = current.firstChild;
    }
    const path: string = segments.filter(Boolean).join('/');
    return path ? `${SITE_URL}${path}/` : SITE_URL;
  }

  private setCanonical(url: string): void {
    let link: HTMLLinkElement | null = this.document.head.querySelector(
      'link[rel="canonical"]'
    );
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }
}
