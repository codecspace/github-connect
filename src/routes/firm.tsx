import { createFileRoute } from '@tanstack/react-router'
import { head, Presentation } from '../aps/Presentation'
export const Route = createFileRoute('/firm')({
  head: () => head('firm'),
  component: () => <Presentation view="firm" />,
})
