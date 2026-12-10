import React from 'react';
import { ArrowLink, ButtonLink, Kicker, PageHero } from '../components/ui';

export default function NotFoundPage() {
  return <main id="main-content">
    <PageHero
      variant="minimal"
      crumb="Page not found"
      kicker="404"
      title={<>This path does not <em>lead to the Centre.</em></>}
      copy="The page you are looking for may have moved. Return to the homepage, explore the project or contact the team."
      actions={<><ButtonLink href="/" variant="primary">Return home</ButtonLink><ArrowLink href="/contact/">Contact the team</ArrowLink></>}
    />
  </main>;
}
