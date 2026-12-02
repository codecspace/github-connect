import { createFileRoute } from '@tanstack/react-router'
import { head, Presentation } from '../aps/Presentation'
export const Route = createFileRoute('/properties/courtyard-residence')({
  head: () => head('properties/courtyard-residence'),
  component: () => <Presentation view="properties/courtyard-residence" />,
})
