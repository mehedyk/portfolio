import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NotFound from '@/pages/NotFound';

describe('404 page', () => {
  it('shows the missing path, a way home and noindex', () => {
    render(<MemoryRouter initialEntries={['/admin']}><NotFound /></MemoryRouter>);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('404');
    expect(screen.getByText(/\/admin · not found/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /take me home/i })).toHaveAttribute('href', '/');
    expect(document.querySelector('meta[name="robots"][content="noindex"]')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Deep Woods' })).toHaveAttribute('aria-pressed', 'true');
  });
});
