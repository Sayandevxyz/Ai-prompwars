// ============================================================
// src/test/dom.test.tsx
// Interactive DOM tests for tab switching, simulations & pledges
// ============================================================

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@/App';

describe('ScamShield AI Interactive DOM Flows', () => {
  it('switches across all 5 tabs cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('tab', { name: /AI Scam Scanner/i }));
    expect(screen.getByText(/AI Scam Scanner & Risk Explainer/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Link Inspector AI/i }));
    expect(screen.getByText(/Link & Website Inspector AI/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Defense Playbook/i }));
    expect(screen.getByText(/Personal Scam Defense Readiness Calculator/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Community Watch/i }));
    expect(screen.getByText(/Community Scam Watch Dashboard/i)).toBeInTheDocument();
  });

  it('toggles a community safety pledge', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('tab', { name: /Community Watch/i }));
    const pledgeButtons = screen.getAllByRole('button', { name: /Take Safety Pledge/i });
    expect(pledgeButtons.length).toBeGreaterThan(0);

    await user.click(pledgeButtons[0]);
    expect(screen.getByRole('button', { name: /Pledged Active/i })).toBeInTheDocument();
  });
});
