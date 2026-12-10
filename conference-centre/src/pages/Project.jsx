import React, { useState } from 'react';
import { donation, gallery, project, stats } from '../data';
import { ArrowLink, ButtonLink, CtaBand, Kicker, Lightbox, PageHero, Photo, SectionHead, StatStrip } from '../components/ui';

const construction = gallery.filter((item) => item.category === 'Construction progress');
const renders = gallery.filter((item) => item.category === 'Masterplan & renders');

export default function ProjectPage() {
  const [lightbox, setLightbox] = useState(null);
  return <main id="main-content">
    <PageHero
      variant="full"
      crumb="Project"
      kicker="Project update"
      title={<>{project.overview}</>}
      copy={project.lead}
      image={gallery.find((item) => item.id === 'progress-03')}
      actions={<><ButtonLink href="/donate/" variant="light">Give to the project</ButtonLink><ButtonLink href="/gallery/" variant="outlineLight">View the gallery</ButtonLink></>}
    />

    <section className="section project-intro">
      <div className="container project-intro__grid">
        <div className="project-intro__copy">
          <Kicker>The project</Kicker>
          <h2>A place of promise, <em>taking shape.</em></h2>
          <p className="lead">{project.lead}</p>
          <p>{project.body}</p>
          <div className="project-intro__actions"><ButtonLink href="/donate/" variant="primary">Support the completion</ButtonLink><ArrowLink href="/contact/">Talk to the project team</ArrowLink></div>
        </div>
        <div className="project-intro__stats"><StatStrip items={stats} /></div>
      </div>
    </section>

    <section className="section project-gallery">
      <div className="container">
        <SectionHead
          kicker="Project update"
          title={<>{project.update}</>}
          copy="Thirteen photographs from the official project gallery document the auditorium construction at the Kwali site."
          action={<span className="section-head__count">{construction.length} photographs</span>}
        />
        <div className="gallery-grid gallery-grid--project">
          {construction.map((item, index) => <button type="button" className="gallery-tile" key={item.id} onClick={() => setLightbox(index)} aria-label={`Open image ${index + 1}: ${item.caption}`}>
            <Photo image={item} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw" />
            <span className="gallery-tile__index">{String(index + 1).padStart(2, '0')}</span>
            <span className="gallery-tile__caption">{item.caption}</span>
          </button>)}
        </div>
      </div>
      <Lightbox items={construction} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </section>

    <section className="section project-masterplan">
      <div className="container project-masterplan__grid">
        <div className="project-masterplan__copy">
          <Kicker>The masterplan</Kicker>
          <h2>A campus conceived for <em>formation.</em></h2>
          <p>The official masterplan and architectural renders show the wider Conference Centre campus proposed for Kwali, Abuja.</p>
          <p>These visuals are published alongside the auditorium construction update on the official Conference Centre website.</p>
          <ArrowLink href="/gallery/">Explore all renders</ArrowLink>
        </div>
        <div className="project-masterplan__media">
          {renders.slice(1, 4).map((item) => <figure key={item.id}><Photo image={item} sizes="(max-width: 900px) 100vw, 30vw" /><figcaption>{item.caption}</figcaption></figure>)}
        </div>
      </div>
    </section>

    <section className="section project-action">
      <div className="container project-action__inner">
        <div>
          <Kicker>Take action</Kicker>
          <h2>Help complete <em>the work.</em></h2>
          <p>The official project page invites partners to give towards the total completion of the Conference Centre.</p>
        </div>
        <div className="project-action__buttons">
          <ButtonLink href={donation.action} variant="primary" external>Take Action</ButtonLink>
          <ButtonLink href="/donate/" variant="outline">More ways to give</ButtonLink>
        </div>
      </div>
    </section>

    <CtaBand
      kicker="Stay close to the work"
      title={<>See the vision <em>for yourself.</em></>}
      copy="Watch the project films, walk through the official renders or speak with the NCCD desk."
      primary={{ href: '/videos/', label: 'Watch the films' }}
      secondary={{ href: '/contact/', label: 'Contact the team' }}
    />
  </main>;
}
