// ============================================================
// src/test/rendering.test.tsx
// Component semantic landmarks & WCAG screen-reader twin tests
// ============================================================

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '@/App';

describe('ScamShield AI Rendering & Accessibility', () => {
  it('renders header, main landmark, footer, and all 5 navigation tabs', () => {
    render(<App />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('tabpanel')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Threat Telemetry/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /AI Scam Scanner/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Link Inspector AI/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Defense Playbook/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Community Watch/i })).toBeInTheDocument();
  });

  it('includes screen-reader twin list for the SVG Threat Radar Map', () => {
    render(<App />);
    expect(screen.getByLabelText(/Digital scam threat radar description/i)).toBeInTheDocument();
  });
});
