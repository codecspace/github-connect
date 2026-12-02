import { createFileRoute } from '@tanstack/react-router'
import { head, Presentation } from '../aps/Presentation'
export const Route = createFileRoute('/portfolio')({
  head: () => head('portfolio'),
  component: () => <Presentation view="portfolio" />,
})
