import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '@/app/App';
import { DEFAULT_STATE } from '@/entities/thread-config/model/defaults';
import { useConfiguratorStore } from '@/entities/thread-config/model/store';

const resetStore = () => {
  useConfiguratorStore.setState({
    ...DEFAULT_STATE,
    matrixFamilyFilter: ['BSP', 'NPT'],
  });
};

describe('ConfiguratorPage', () => {
  beforeEach(() => {
    resetStore();
  });

  it('updates the result when standards change', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText('Male standard'), 'G');
    await user.selectOptions(screen.getByLabelText('Female standard'), 'G');

    expect(screen.getByTestId('compatibility-status')).toHaveTextContent('Compatible with caution');
  });

  it('updates the result when sizes change', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText('Female size'), '3/4');

    expect(screen.getByTestId('compatibility-status')).toHaveTextContent('Incompatible');
  });

  it('switches language', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'ru' }));

    expect(screen.getByText('Инженерная справка')).toBeInTheDocument();
  });

  it('updates diagnostics panel content', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.selectOptions(screen.getByLabelText('Male standard'), 'NPT');
    await user.selectOptions(screen.getByLabelText('Female standard'), 'G');

    expect(screen.getAllByText('ANGLE MISMATCH').length).toBeGreaterThan(0);
  });

  it('applies a pair from the matrix', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'NPT to G' }));

    expect(screen.getByText('NPT 1/2" → G 1/2"')).toBeInTheDocument();
    expect(screen.getByTestId('compatibility-status')).toHaveTextContent('Incompatible');
  });

  it('switches preview mode', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Technical view' }));

    expect(screen.getByRole('button', { name: 'Technical view' })).toHaveAttribute('aria-pressed', 'true');
  });
});
