import { createFileRoute } from '@tanstack/react-router'
import { head, Presentation } from '../aps/Presentation'
export const Route = createFileRoute('/properties/poolside-villa')({
  head: () => head('properties/poolside-villa'),
  component: () => <Presentation view="properties/poolside-villa" />,
})
