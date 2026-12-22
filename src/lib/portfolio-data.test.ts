import { describe, expect, it } from 'vitest';
import { education, linkedinUrl, projects } from './portfolio-data';

describe('owner-provided resume facts', () => {
  it('shows Divya Vaahan plus the original three projects', () => {
    expect(projects.map(p => p.title)).toEqual(['Divya Vaahan', 'Brain Tumor Detection', 'Forecasting Crime Categories', 'Business Data Management']);
  });
  it('keeps intermediate and school CGPA', () => {
    expect(education.map(e => e.score)).toEqual(['9.54', '10.0']);
  });
  it('links the LinkedIn profile', () => {
    expect(linkedinUrl).toBe('https://www.linkedin.com/in/mallareddypranavi');
  });
});
