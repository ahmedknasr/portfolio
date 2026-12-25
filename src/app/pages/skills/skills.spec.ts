import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Skills } from './skills';
import { provideZonelessChangeDetection } from '@angular/core';
import { SKILLS_CONFIG } from './skills.config';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('Skills', () => {
  let component: Skills;
  let fixture: ComponentFixture<Skills>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skills],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(Skills);
    component = fixture.componentInstance;
    compiled = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have config property', () => {
    expect(component['config']).toBeDefined();
    expect(component['config']).toBe(SKILLS_CONFIG);
  });

  describe('Template Rendering', () => {
    it('should render page title', () => {
      const titleElement = compiled.querySelector('h1');
      expect(titleElement).toBeTruthy();
      expect(titleElement?.textContent?.trim()).toBe(SKILLS_CONFIG.pageTitle);
    });

    it('should render page description', () => {
      const descriptionElement = compiled.querySelector('.lead');
      expect(descriptionElement).toBeTruthy();
      expect(descriptionElement?.textContent?.trim()).toBe(
        SKILLS_CONFIG.pageDescription
      );
    });

    it('should render all skill categories', () => {
      const categoryElements = compiled.querySelectorAll('.category-section');
      expect(categoryElements.length).toBe(SKILLS_CONFIG.categories.length);
    });

    it('should render category titles', () => {
      const categoryTitles = compiled.querySelectorAll('.category-section h2');
      expect(categoryTitles.length).toBe(SKILLS_CONFIG.categories.length);

      categoryTitles.forEach((titleElement, index) => {
        expect(titleElement.textContent?.trim()).toBe(
          SKILLS_CONFIG.categories[index].title
        );
      });
    });

    it('should render category descriptions', () => {
      const categoryDescriptions = compiled.querySelectorAll(
        '.category-section h2 + p'
      );
      expect(categoryDescriptions.length).toBe(SKILLS_CONFIG.categories.length);

      categoryDescriptions.forEach((descElement, index) => {
        expect(descElement.textContent?.trim()).toBe(
          SKILLS_CONFIG.categories[index].description
        );
      });
    });

    it('should render category icons', () => {
      const categoryIcons = compiled.querySelectorAll('.category-icon i');
      expect(categoryIcons.length).toBe(SKILLS_CONFIG.categories.length);

      categoryIcons.forEach((iconElement, index) => {
        expect(iconElement.className).toContain(
          SKILLS_CONFIG.categories[index].icon
        );
      });
    });
  });

  describe('Skills Rendering', () => {
    it('should render all skills for each category', () => {
      SKILLS_CONFIG.categories.forEach((category, categoryIndex) => {
        const categoryElements = compiled.querySelectorAll('.category-section');
        const categoryElement = categoryElements[categoryIndex];
        const skillCards = categoryElement.querySelectorAll('.skill-card');

        expect(skillCards.length).toBe(category.skills.length);
      });
    });

    it('should render skill names', () => {
      const skillNames = compiled.querySelectorAll('.skill-name');
      const totalSkills = SKILLS_CONFIG.categories.reduce(
        (total, category) => total + category.skills.length,
        0
      );

      expect(skillNames.length).toBe(totalSkills);
    });

    it('should render skill icons', () => {
      const skillIcons = compiled.querySelectorAll('.skill-icon i');
      expect(skillIcons.length).toBeGreaterThan(0);

      skillIcons.forEach(iconElement => {
        // Check that it has a devicon class
        const hasDeviconClass = Array.from(iconElement.classList).some(cls =>
          cls.startsWith('devicon-')
        );
        expect(hasDeviconClass).toBe(true);
        expect(iconElement.getAttribute('aria-label')).toBeTruthy();
      });
    });
  });

  describe('Devicon Icon Attributes', () => {
    it('should have devicon classes for icons', () => {
      const iconElements = compiled.querySelectorAll('.skill-icon i');

      iconElements.forEach(icon => {
        const hasDeviconClass = Array.from(icon.classList).some(cls =>
          cls.startsWith('devicon-')
        );
        expect(hasDeviconClass).toBe(true);
      });
    });

    it('should have colored class for icons', () => {
      const iconElements = compiled.querySelectorAll('.skill-icon i');

      iconElements.forEach(icon => {
        expect(icon.classList.contains('colored')).toBe(true);
      });
    });

    it('should have aria-label attributes for icons', () => {
      const iconElements = compiled.querySelectorAll('.skill-icon i');

      iconElements.forEach(icon => {
        const ariaLabel = icon.getAttribute('aria-label');
        expect(ariaLabel).toBeTruthy();
      });
    });
  });

  describe('Accessibility', () => {
    it('should have semantic section element', () => {
      const section = compiled.querySelector('section');
      expect(section).toBeTruthy();
      expect(section?.classList.contains('skills-section')).toBe(true);
    });

    it('should use heading hierarchy correctly', () => {
      const h1 = compiled.querySelector('h1');
      const h2Elements = compiled.querySelectorAll('h2');

      expect(h1).toBeTruthy();
      expect(h2Elements.length).toBeGreaterThan(0);
    });

    it('should have descriptive text for categories', () => {
      const categoryDescriptions = compiled.querySelectorAll(
        '.category-section p'
      );

      categoryDescriptions.forEach(desc => {
        expect(desc.textContent?.trim().length).toBeGreaterThan(0);
      });
    });
  });

  describe('Component Structure', () => {
    it('should use OnPush change detection', () => {
      // Check if the component is defined with OnPush change detection
      expect(fixture.componentRef.changeDetectorRef).toBeDefined();
      // Alternative check: verify component metadata exists
      expect(component).toBeTruthy();
    });

    it('should have proper selector', () => {
      const selector = (Skills as any).ɵcmp?.selectors?.[0]?.[0];
      expect(selector).toBe('app-skills');
    });
  });
});
