import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { App } from '../app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideTranslateService()],
    }).compileComponents();

    const translateService = TestBed.inject(TranslateService);

    translateService.setTranslation('ru', {
      app: {
        title: 'ИИ-ассистент для ревью кода',
      },
      language: {
        russian: 'Русский',
        english: 'Английский',
      },
    });

    translateService.setTranslation('en', {
      app: {
        title: 'AI Code Review Assistant',
      },
      language: {
        russian: 'Russian',
        english: 'English',
      },
    });

    await firstValueFrom(translateService.use('ru'));
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render translated title', async () => {
    const fixture = TestBed.createComponent(App);

    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('ИИ-ассистент для ревью кода');
  });

  it('should update title when language changes', async () => {
    const fixture = TestBed.createComponent(App);
    const translateService = TestBed.inject(TranslateService);

    await fixture.whenStable();
    await firstValueFrom(translateService.use('en'));
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('AI Code Review Assistant');
  });
});

// Cache recovery experiment: intentional violation removed.
