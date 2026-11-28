import { render, screen, fireEvent, act } from '@testing-library/react';
import { Footer } from '@/components/Footer';

describe('Footer closing scene', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  const scene = (name: string) => screen.getByRole('button', { name });

  it('switches scenes and ignores clicks during the 1000ms crossfade', () => {
    render(<Footer />);
    fireEvent.click(scene('Still Water'));
    fireEvent.click(scene('Quiet Dawn')); // too soon → ignored
    expect(scene('Still Water')).toHaveAttribute('aria-pressed', 'true');
    expect(scene('Quiet Dawn')).toHaveAttribute('aria-pressed', 'false');
    act(() => { vi.advanceTimersByTime(1000); });
    fireEvent.click(scene('Quiet Dawn'));
    expect(scene('Quiet Dawn')).toHaveAttribute('aria-pressed', 'true');
  });

  it('has no placeholder product copy', () => {
    render(<Footer />);
    expect(screen.queryByText(/Lumora|Get Early Access|Pricing|12,000\+/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /research site/i })).toHaveAttribute('href', expect.stringContaining('liteforensicnet'));
  });
});
