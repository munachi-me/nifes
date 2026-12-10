import React from 'react';
import { brand, gallery, heroImage, mission, project, stats, story, team, videos, vision } from '../data';
import { ArrowLink, ButtonLink, CtaBand, Icon, Kicker, Photo, SectionHead, StatStrip, VideoEmbed } from '../components/ui';

const image = (id) => gallery.find((item) => item.id === id);

export default function HomePage() {
  const mosaic = [image('ground-02'), image('aerial-01'), image('progress-05'), image('ground-06'), image('progress-10')];
  return <main id="main-content">
    <section className="home-hero">
      <Photo image={heroImage} sizes="100vw" loading="eager" className="home-hero__image" />
      <div className="home-hero__veil" aria-hidden="true" />
      <div className="container home-hero__inner">
        <Kicker light>NIFES Conference Centre · Kwali, Abuja</Kicker>
        <h1>Land of <em>Promise.</em></h1>
        <p className="home-hero__copy">We are calling you to be part of this great work by donating towards the NIFES Conference Centre Project as we set out to raise ₦5 billion for the total completion of the project.</p>
        <div className="home-hero__actions">
          <ButtonLink href="/project/" variant="light">Explore the project</ButtonLink>
          <ButtonLink href="/donate/" variant="outlineLight">Give to the project</ButtonLink>
        </div>
      </div>
      <div className="container home-hero__meta">
        <span><Icon name="pin" size={15} />Kwali, Abuja</span>
        <span><Icon name="building" size={15} />Auditorium under construction</span>
        <span><Icon name="heart" size={15} />A project of NIFES</span>
        <a href="#vision">Scroll to explore <Icon name="chevron" size={14} /></a>
      </div>
    </section>

    <section className="section intro" id="vision">
      <div className="container intro__grid">
        <div>
          <Kicker>The vision</Kicker>
          <h2>A serene place to <em>train and disciple.</em></h2>
        </div>
        <div className="intro__copy">
          <p className="lead">{project.lead}</p>
          <p>{story.lead} {story.body}</p>
          <ArrowLink href="/about/">The story behind the Centre</ArrowLink>
        </div>
      </div>
      <div className="container vision-grid">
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
    </section>

    <section className="section story">
      <div className="container story__grid">
        <div className="story__media">
          <figure className="story__figure story__figure--large">
            <Photo image={image('ground-08')} sizes="(max-width: 900px) 100vw, 44vw" />
            <figcaption>Official architectural render</figcaption>
          </figure>
          <figure className="story__figure story__figure--small">
            <Photo image={image('aerial-02')} sizes="(max-width: 900px) 50vw, 22vw" />
            <figcaption>Proposed campus masterplan</figcaption>
          </figure>
          <div className="story__stamp"><span>Since</span><strong>1968</strong><small>NIFES</small></div>
        </div>
        <div className="story__copy">
          <Kicker>A wider story</Kicker>
          <h2>More than five decades of <em>student transformation.</em></h2>
          <p className="lead">{story.lead}</p>
          <p>{story.body}</p>
          <StatStrip items={stats} />
          <ArrowLink href="/about/">Read the vision and story</ArrowLink>
        </div>
      </div>
    </section>

    <section className="project-feature">
      <div className="container project-feature__grid">
        <div className="project-feature__copy">
          <Kicker light>Project update</Kicker>
          <h2>Building for the <em>next generation.</em></h2>
          <p>{project.body}</p>
          <div className="project-feature__status"><span>Current focus</span><strong>{project.update}</strong></div>
          <div className="project-feature__actions">
            <ButtonLink href="/project/" variant="light">See the project</ButtonLink>
            <ArrowLink href="/gallery/" light>View the gallery</ArrowLink>
          </div>
        </div>
        <figure className="project-feature__media">
          <Photo image={image('progress-03')} sizes="(max-width: 900px) 100vw, 50vw" />
          <figcaption><span>Auditorium construction, Kwali</span><span>Official project photograph</span></figcaption>
        </figure>
      </div>
    </section>

    <section className="section gallery-preview">
      <div className="container">
        <SectionHead
          kicker="Gallery"
          title={<>The Centre, <em>in view.</em></>}
          copy="Official masterplan renders and photographs from the auditorium construction at Kwali."
          action={<ArrowLink href="/gallery/">Open the full gallery</ArrowLink>}
        />
        <div className="gallery-preview__grid">
          {mosaic.map((item, index) => <a href="/gallery/" className={`gallery-preview__item gallery-preview__item--${index + 1}`} key={item.id} aria-label={`View gallery: ${item.caption}`}>
            <Photo image={item} sizes="(max-width: 760px) 100vw, 40vw" />
            <span>{item.caption}</span>
          </a>)}
        </div>
      </div>
    </section>

    <section className="section video-feature">
      <div className="container">
        <SectionHead
          kicker="Watch"
          title={<>See the vision <em>take shape.</em></>}
          copy="Two films from NIFES National on the Conference Centre development and the ₦5 billion project."
          action={<ArrowLink href="/videos/">All videos</ArrowLink>}
        />
        <div className="video-feature__grid">
          <VideoEmbed video={videos[0]} className="video-feature__main" />
          <div className="video-feature__aside">
            <VideoEmbed video={videos[1]} />
            <p>Films published by <a href={brand.youtubeUrl} target="_blank" rel="noopener noreferrer">Nifes National on YouTube <Icon name="upRight" size={12} /></a>.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section people">
      <div className="container people__grid">
        <figure className="people__media">
          <Photo image={team.image} sizes="(max-width: 900px) 100vw, 42vw" />
          <figcaption><span>{team.name}</span><span>{team.role}</span></figcaption>
        </figure>
        <div className="people__copy">
          <Kicker>The people behind the project</Kicker>
          <h2>A kingdom-minded team, <em>serving the vision.</em></h2>
          <p className="lead">{team.name}, {team.role}</p>
          <p>{team.bio}</p>
          <div className="people__lists">
            <div><h3>Professional expertise</h3><ul>{team.expertise.map((item) => <li key={item}><Icon name="check" size={14} />{item}</li>)}</ul></div>
            <div><h3>Personal qualities</h3><ul>{team.qualities.map((item) => <li key={item}><Icon name="check" size={14} />{item}</li>)}</ul></div>
          </div>
          <ArrowLink href="/contact/">Contact the project team</ArrowLink>
        </div>
      </div>
    </section>

    <CtaBand
      kicker="Be part of the work"
      title={<>Give to NIFES Conference Centre <em>today.</em></>}
      copy="Your gift goes towards the total completion of the Conference Centre project at Kwali, Abuja."
      primary={{ href: '/donate/', label: 'Give to the project' }}
      secondary={{ href: '/contact/', label: 'Talk to the team' }}
    />

    <section className="section location">
      <div className="container location__grid">
        <div className="location__copy">
          <Kicker>Find us</Kicker>
          <h2>The Land of Promise, <em>Kwali.</em></h2>
          <p>The Conference Centre is being developed at Kwali, Abuja. The project office is at the NIFES national office in Jos.</p>
          <dl className="contact-list">
            <div><dt><Icon name="pin" size={16} />Project office</dt><dd>{brand.office}</dd></div>
            <div><dt><Icon name="mail" size={16} />Email</dt><dd><a href={`mailto:${brand.email}`}>{brand.email}</a></dd></div>
            <div><dt><Icon name="phone" size={16} />Phone</dt><dd><a href={`tel:${brand.phoneHref}`}>{brand.phone}</a></dd></div>
          </dl>
          <ButtonLink href="/contact/" variant="outline">Contact and directions</ButtonLink>
        </div>
        <div className="location__map">
          <iframe src={brand.mapEmbed} title="Map showing the NIFES Conference Centre at Kwali, Abuja" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
          <a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <Icon name="upRight" size={14} /></a>
        </div>
      </div>
    </section>
  </main>;
}
