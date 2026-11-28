import { render, screen, fireEvent } from '@testing-library/react';
import { ChatAssistant } from '@/components/ChatAssistant';

describe('ChatAssistant', () => {
  it('opens the chat panel without crashing', () => {
    render(<ChatAssistant />);
    fireEvent.click(screen.getByRole('button', { name: /open chat/i }));
    expect(screen.getByRole('dialog', { name: /chat with the portfolio assistant/i })).toBeInTheDocument();
    expect(screen.getByText('AI Assistant')).toBeInTheDocument();
  });

  it('closes with Escape', async () => {
    render(<ChatAssistant />);
    fireEvent.click(screen.getByRole('button', { name: /open chat/i }));
    fireEvent.keyDown(document, { key: 'Escape' });
    await vi.waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('falls back to the offline knowledge base when the API is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    render(<ChatAssistant />);
    fireEvent.click(screen.getByRole('button', { name: /open chat/i }));
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'what is your thesis?' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText(/LiteForensicNet/)).toBeInTheDocument();
    expect(screen.getByText('Knowledge Base')).toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  it('the ghost is just for play: poking it does not open the chat', () => {
    render(<ChatAssistant />);
    fireEvent.click(screen.getByRole('button', { name: /poke the ghost/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /open chat/i })).toBeInTheDocument();
  });
});
