import { createFileRoute } from '@tanstack/react-router'
import { head, Presentation } from '../aps/Presentation'
export const Route = createFileRoute('/properties/city-workspace')({
  head: () => head('properties/city-workspace'),
  component: () => <Presentation view="properties/city-workspace" />,
})
