import React from 'react';
import { gallery, mission, project, stats, story, team, vision } from '../data';
import { ArrowLink, ButtonLink, CtaBand, Icon, Kicker, PageHero, Photo, SectionHead, StatStrip } from '../components/ui';

const image = (id) => gallery.find((item) => item.id === id);

export default function AboutPage() {
  return <main id="main-content">
    <PageHero
      crumb="The Centre"
      kicker="About the Centre"
      title={<>A place set apart for <em>what God is doing.</em></>}
      copy="NIFES is building a Conference Centre to train and disciple more students across the nation, with a desire to create a serene environment for training."
      image={image('ground-01')}
      actions={<><ButtonLink href="/project/" variant="primary">Explore the project</ButtonLink><ArrowLink href="/donate/">Support the work</ArrowLink></>}
      meta={[['Location', 'Kwali, Abuja'], ['Project', 'NIFES Conference Centre'], ['Current focus', 'Auditorium construction']]}
    />

    <section className="section vision-section">
      <div className="container">
        <SectionHead
          kicker="Vision and mission"
          title={<>The conviction behind <em>the Centre.</em></>}
          copy="The Conference Centre grows out of the same vision and mission that have shaped NIFES for more than five decades."
        />
        <div className="vision-grid vision-grid--about">
          <article className="vision-card">
            <div className="vision-card__mark"><img src="/assets/images/vision/vision-mark-240.webp" alt="" width="80" height="80" loading="lazy" /></div>
            <Kicker>{vision.label}</Kicker>
            <blockquote>{vision.statement}</blockquote>
          </article>
          <article className="vision-card">
            <div className="vision-card__mark"><img src="/assets/images/vision/mission-mark-240.webp" alt="" width="80" height="80" loading="lazy" /></div>
            <Kicker>{mission.label}</Kicker>
            <blockquote>{mission.statement}</blockquote>
          </article>
        </div>
      </div>
    </section>

    <section className="section about-story">
      <div className="container about-story__grid">
        <div className="about-story__copy">
          <Kicker>A wider story</Kicker>
          <h2>More than five decades of <em>student transformation.</em></h2>
          <p className="lead">{story.lead}</p>
          <p>{story.body}</p>
          <StatStrip items={stats} />
        </div>
        <figure className="about-story__media">
          <Photo image={image('ground-04')} sizes="(max-width: 900px) 100vw, 48vw" />
          <figcaption><span>Official architectural render</span><span>NIFES Conference Centre</span></figcaption>
        </figure>
      </div>
    </section>

    <section className="section reasons">
      <div className="container">
        <SectionHead
          kicker="Why this place"
          title={<>Space to train, <em>disciple and send.</em></>}
          copy="The project brief describes a serene environment for training and discipleship, within the wider mission of NIFES."
        />
        <div className="reasons__grid">
          <article><span>01</span><h3>Train and disciple</h3><p>The Centre is being built to train and disciple more students across the nation.</p></article>
          <article><span>02</span><h3>A serene environment</h3><p>The project brief describes a serene environment for training and discipleship.</p></article>
          <article><span>03</span><h3>A national project</h3><p>A shared work of NIFES and the associates it has trained across Nigeria and the diaspora.</p></article>
        </div>
      </div>
    </section>

    <section className="section about-team">
      <div className="container about-team__grid">
        <figure className="about-team__media">
          <Photo image={team.image} sizes="(max-width: 900px) 100vw, 38vw" />
          <figcaption><span>{team.name}</span><span>{team.role}</span></figcaption>
        </figure>
        <div className="about-team__copy">
          <Kicker>The project team</Kicker>
          <h2>Serving the vision with <em>skill and conviction.</em></h2>
          <p className="lead">{team.name}, {team.role}</p>
          <p>{team.bio}</p>
          <div className="about-team__lists">
            <div><h3>Professional expertise</h3><ul>{team.expertise.map((item) => <li key={item}><Icon name="check" size={14} />{item}</li>)}</ul></div>
            <div><h3>Personal qualities</h3><ul>{team.qualities.map((item) => <li key={item}><Icon name="check" size={14} />{item}</li>)}</ul></div>
          </div>
          <ArrowLink href="/contact/">Contact the project team</ArrowLink>
        </div>
      </div>
    </section>

    <section className="section about-project-note">
      <div className="container about-project-note__inner">
        <div><Kicker>The work continues</Kicker><h2>A project that needs <em>many hands.</em></h2></div>
        <div><p>{project.body}</p><div className="about-project-note__actions"><ButtonLink href="/donate/" variant="primary">Give to the project</ButtonLink><ArrowLink href="/project/">See the progress</ArrowLink></div></div>
      </div>
    </section>

    <CtaBand
      kicker="Come and see"
      title={<>The Land of Promise, <em>Kwali.</em></>}
      copy="Find the site, contact the project team or give towards the completion of the Conference Centre."
      primary={{ href: '/contact/', label: 'Contact and directions' }}
      secondary={{ href: '/gallery/', label: 'View the gallery' }}
    />
  </main>;
}
