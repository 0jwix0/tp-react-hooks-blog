import { render, screen } from '@testing-library/react';
import App from './App';

test('renders blog title', () => {
  render(<App />);
  const titleElement = screen.getByRole('heading', { name: /Blog/i });
  expect(titleElement).toBeInTheDocument();
});
