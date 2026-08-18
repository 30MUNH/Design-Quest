import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

beforeEach(() => {
  localStorage.clear();
});

function renderRoute(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>,
  );
}

describe('DesignQuest routed experience', () => {
  it('renders every primary route', () => {
    for (const route of [
      '/',
      '/challenge',
      '/workspace/empathize',
      '/workspace/define',
      '/workspace/ideate',
      '/workspace/prototype',
      '/workspace/test',
      '/report',
      '/docs',
    ]) {
      const view = renderRoute(route);
      expect(
        screen.getAllByText(
          /DesignQuest|Workspace stage|Learning report|Reviewer documentation|Campus challenge/,
        ).length,
      ).toBeGreaterThan(0);
      view.unmount();
    }
  });

  it('lets a keyboard/click user ask, save evidence, and open the evidence chain', async () => {
    const user = userEvent.setup();
    renderRoute('/workspace/empathize');
    await user.click(screen.getAllByText('Ask')[2]);
    await user.click(screen.getByText('Save as Assumption'));
    expect(screen.getByText(/A live map alone/)).toBeInTheDocument();
    await user.click(screen.getByText('Open transcript'));
    expect(screen.getByRole('dialog', { name: 'Interview transcript' })).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await user.click(screen.getByText(/Evidence Chain/));
    expect(screen.getByRole('dialog', { name: 'Evidence Chain' })).toBeInTheDocument();
    expect(screen.getAllByText(/Unsupported assumption|contradicted/i).length).toBeGreaterThan(0);
  });

  it('runs a test, applies an iteration, and shows the improved second run', async () => {
    const user = userEvent.setup();
    renderRoute('/workspace/test');
    await user.click(screen.getByText('Run simulated test'));
    expect(screen.getByText(/Round 1: not completed/)).toBeInTheDocument();
    await user.click(screen.getByText('Apply iteration'));
    await user.click(screen.getByText('Run simulated test'));
    expect(screen.getByText(/Round 2: completed/)).toBeInTheDocument();
  });

  it('exposes selected idea, prototype assumption, preview, and finding recording controls', async () => {
    const user = userEvent.setup();
    renderRoute('/workspace/ideate');
    await user.click(screen.getAllByText('Select to prototype')[0]);
    await user.click(screen.getByText('Prototype'));
    expect(screen.getByText('Selected idea')).toBeInTheDocument();
    expect(screen.getByText('Prototype preview')).toBeInTheDocument();
    await user.type(screen.getAllByLabelText('Assumption to test')[0], 'Status colors are clear');
    await user.click(screen.getByText('Test'));
    await user.click(screen.getByText('Run simulated test'));
    await user.selectOptions(screen.getAllByLabelText(/Finding classification/)[0], 'said');
    expect(screen.getAllByText('recorded').length).toBeGreaterThan(0);
  });
});
