import { createFileRoute } from '@tanstack/react-router'
import { head, Presentation } from '../aps/Presentation'
export const Route = createFileRoute('/')({
  head: () => head('home'),
  component: () => <Presentation view="home" />,
})
