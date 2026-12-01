import { useIntl } from '@openedx/frontend-base';
import { Container } from '@openedx/paragon';
import ExampleSlot from '@src/slots/ExampleSlot/ExampleSlot';
import messages from './messages';

const ExamplePage = () => {
  const { formatMessage } = useIntl();
  return (
    <main>
      <Container className="py-5">
        <h1>{formatMessage(messages['template.example.heading'])}</h1>
        <p>{formatMessage(messages['template.example.greeting'])}</p>
        <ExampleSlot />
      </Container>
    </main>
  );
};

export default ExamplePage;
