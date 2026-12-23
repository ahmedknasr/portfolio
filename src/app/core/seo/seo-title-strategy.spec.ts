import {
  Component,
  DOCUMENT,
  provideZonelessChangeDetection,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, TitleStrategy } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  SeoTitleStrategy,
} from './seo-title-strategy';

@Component({ template: '' })
class Blank {}

describe('SeoTitleStrategy', () => {
  let router: Router;
  let meta: Meta;
  let document: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([
          { path: '', component: Blank },
          {
            path: 'skills',
            title: 'Technical Skills',
            data: { description: 'Skills description' },
            component: Blank,
          },
        ]),
        { provide: TitleStrategy, useClass: SeoTitleStrategy },
      ],
    });
    router = TestBed.inject(Router);
    meta = TestBed.inject(Meta);
    document = TestBed.inject(DOCUMENT);
  });

  afterEach(() => {
    document.head.querySelector('link[rel="canonical"]')?.remove();
  });

  it('uses the default title, description and site URL on the home page', async () => {
    await router.navigateByUrl('/');

    expect(TestBed.inject(Title).getTitle()).toBe(DEFAULT_TITLE);
    expect(meta.getTag('name="description"')?.content).toBe(
      DEFAULT_DESCRIPTION
    );
    expect(
      document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')
    ).toBe(SITE_URL);
  });

  it('sets page-specific tags and a trailing-slash canonical URL', async () => {
    await router.navigateByUrl('/skills');

    const title: string = `Technical Skills | ${SITE_NAME}`;
    const url: string = `${SITE_URL}skills/`;
    expect(TestBed.inject(Title).getTitle()).toBe(title);
    expect(meta.getTag('name="description"')?.content).toBe(
      'Skills description'
    );
    expect(meta.getTag('property="og:title"')?.content).toBe(title);
    expect(meta.getTag('property="og:url"')?.content).toBe(url);
    expect(meta.getTag('name="twitter:url"')?.content).toBe(url);
    expect(
      document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')
    ).toBe(url);
  });
});
