import { createFileRoute } from '@tanstack/react-router'
import { head, Presentation } from '../aps/Presentation'
export const Route = createFileRoute('/buyer-guide')({
  head: () => head('buyer-guide'),
  component: () => <Presentation view="buyer-guide" />,
})
