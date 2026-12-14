import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from '../app';

describe('App', () => {
  afterEach(cleanup);
  it('renders the Russian title by default', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'ИИ-ассистент для ревью кода',
    );
  });

  it('switches between Russian and English', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Английский' }));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('AI Code Review Assistant');
    fireEvent.click(screen.getByRole('button', { name: 'Russian' }));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'ИИ-ассистент для ревью кода',
    );
  });
});
