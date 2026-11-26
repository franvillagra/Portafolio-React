import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio hero', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Hi, I'm Francisco Villagra/i })).toBeInTheDocument();
});
