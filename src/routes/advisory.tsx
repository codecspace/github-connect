import { createFileRoute } from '@tanstack/react-router'
import { head, Presentation } from '../aps/Presentation'
export const Route = createFileRoute('/advisory')({
  head: () => head('advisory'),
  component: () => <Presentation view="advisory" />,
})
