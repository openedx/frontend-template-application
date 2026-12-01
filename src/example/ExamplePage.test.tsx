import { render, screen } from '@testing-library/react';
import { IntlProvider } from '@openedx/frontend-base';
import ExamplePage from './ExamplePage';

describe('ExamplePage', () => {
  it('renders the heading and greeting', () => {
    render(
      <IntlProvider locale="en" messages={{}}>
        <ExamplePage />
      </IntlProvider>
    );
    expect(screen.getByRole('heading', { name: 'Example Page' })).toBeInTheDocument();
    expect(screen.getByText('Hello world!')).toBeInTheDocument();
  });
});
