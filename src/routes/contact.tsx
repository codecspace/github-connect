import { createFileRoute } from '@tanstack/react-router'
import { head, Presentation } from '../aps/Presentation'
export const Route = createFileRoute('/contact')({
  head: () => head('contact'),
  component: () => <Presentation view="contact" />,
})
