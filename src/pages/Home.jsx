import React, { useState } from 'react';
import { articles, cardinalStrategies, events, managementTeam, nacfCentres, programmes, studentLeaders, testimonials, vision, mission } from '../data';
import { ArrowLink, ArticleCard, ButtonLink, CtaBand, Icon, Kicker, Media, ProfileCard, Reveal, SectionHead } from '../components/ui';

const tickerItems = ['Evangelism', 'Discipleship', 'Leadership development', 'Missions', 'Campus ministry', 'Student initiative', 'Interdenominational fellowship'];

function Hero() {
  return <section className="home-hero">
    <Media src="/assets/photos/hero-joy.jpg" alt="NIFES students worshipping together at a national gathering" loading="eager" className="home-hero__image" />
    <div className="home-hero__veil" aria-hidden="true" />
    <div className="container home-hero__inner">
      <div className="home-hero__copy">
        <Kicker light>Nigeria Fellowship of Evangelical Students</Kicker>
        <h1>Students reaching<br />students <em>for Christ.</em></h1>
        <p className="home-hero__lede">A national, interdenominational movement forming Christ-like students on Nigeria’s campuses — and sending them to transform the campus, Church and society.</p>
        <div className="home-hero__actions">
          <ButtonLink href="/about-us/" variant="light">Discover NIFES</ButtonLink>
          <ButtonLink href="/programmes/" variant="outlineLight">Explore our work</ButtonLink>
        </div>
      </div>
      <div className="home-hero__side">
        <span className="home-hero__side-label">Est. 1968 · Ilorin, Nigeria</span>
        <p>“To be a movement of Christ-like students in Nigeria’s tertiary institutions transforming the campus, and society upon graduation.”</p>
        <ArrowLink href="/about-us/" light>Our vision &amp; mission</ArrowLink>
      </div>
    </div>
    <div className="home-hero__foot">
      <div className="container home-hero__foot-inner">
        <span><i />Student-led · Scripture-shaped</span>
        <span className="home-hero__scroll">Scroll to explore <Icon name="arrow" size={14} /></span>
      </div>
    </div>
  </section>;
}

function Ticker() {
  return <div className="ticker" aria-hidden="true">
    <div className="ticker__track">
      {[0, 1].map((repeat) => <div className="ticker__set" key={repeat}>
        {tickerItems.map((item) => <span key={`${repeat}-${item}`}>{item}<b>✦</b></span>)}
      </div>)}
    </div>
  </div>;
}

function Intro() {
  return <section className="section intro">
    <div className="container intro__grid">
      <Reveal className="intro__lead">
        <Kicker>Who we are</Kicker>
        <h2>A fellowship of students,<br /><em>reaching students.</em></h2>
      </Reveal>
      <Reveal className="intro__copy">
        <p className="intro__statement">The Nigeria Fellowship of Evangelical Students is an indigenous, non-governmental and interdenominational movement of evangelical Christian students in Nigeria’s tertiary institutions.</p>
        <p>We create spaces for students to encounter Scripture, grow in faith and serve their communities. Through small-group Bible studies, evangelism, prayer, discipleship and leadership training, NIFES helps a generation discover a faith that holds.</p>
        <ArrowLink href="/about-us/">Read the NIFES story</ArrowLink>
      </Reveal>
    </div>
    <div className="container intro__markers">
      {['Evangelical', 'Interdenominational', 'Campus-based', 'Student-led'].map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong></div>)}
    </div>
  </section>;
}

function Manifesto() {
  return <section className="manifesto">
    <div className="container">
      <div className="manifesto__head">
        <Kicker light>A clear calling</Kicker>
        <h2>Rooted in Scripture.<br /><em>Sent to the campus.</em></h2>
      </div>
      <div className="manifesto__statements">
        <Reveal className="manifesto__item">
          <span className="manifesto__num">01</span>
          <p className="manifesto__label">Our vision</p>
          <p className="manifesto__text">{vision}</p>
        </Reveal>
        <Reveal className="manifesto__item">
          <span className="manifesto__num">02</span>
          <p className="manifesto__label">Our mission</p>
          <p className="manifesto__text">{mission}</p>
        </Reveal>
      </div>
      <div className="manifesto__foot">
        <span>To win and disciple students for Jesus Christ.</span>
        <ArrowLink href="/our-distinctive/" light>What makes NIFES distinct</ArrowLink>
      </div>
    </div>
  </section>;
}

function Strategies() {
  const [active, setActive] = useState(0);
  return <section className="section strategies">
    <div className="container">
      <SectionHead kicker="How we serve" title={<>Four commitments.<br /><em>One movement.</em></>} copy="Our cardinal strategies bring the NIFES vision to life on campus and beyond." action={<ArrowLink href="/programmes/">See how we work</ArrowLink>} />
      <div className="strategies__grid">
        <div className="strategies__list" role="list">
          {cardinalStrategies.map((item, index) => <button type="button" role="listitem" key={item.number} className={`strategy ${active === index ? 'is-active' : ''}`} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
            <span className="strategy__num">{item.number}</span>
            <span className="strategy__body"><strong>{item.title}</strong><span>{item.short}</span></span>
            <Icon name="arrow" size={20} />
          </button>)}
        </div>
        <div className="strategies__visual" aria-hidden="true">
          {cardinalStrategies.map((item, index) => <Media key={item.number} src={programmes[index].image} alt="" className={active === index ? 'is-active' : ''} />)}
          <div className="strategies__visual-caption"><span>{cardinalStrategies[active].number} / 04</span><strong>{cardinalStrategies[active].title}</strong></div>
        </div>
      </div>
    </div>
  </section>;
}

function HistoryBand() {
  return <section className="history-band">
    <div className="history-band__media">
      <Media src="/assets/photos/preacher-bw.jpg" alt="A NIFES leader speaking at a national conference" />
      <span className="history-band__caption">A goodly heritage · NIFES archive</span>
    </div>
    <div className="history-band__copy">
      <Kicker light>The story so far</Kicker>
      <div className="history-band__year">1968</div>
      <h2>From a small beginning to a shared national calling.</h2>
      <p>NIFES was formally inaugurated on 31 August 1968, when representatives of eleven evangelical student groups gathered in Ilorin to adopt a constitution and commit themselves to the work among Nigerian students.</p>
      <ArrowLink href="/our-history/" light>Walk through our history</ArrowLink>
    </div>
  </section>;
}

function Facts() {
  const items = [
    ['1968', 'The year NIFES was inaugurated in Ilorin'],
    ['11', 'Founding evangelical student groups'],
    ['04', 'Cardinal strategies shaping our work'],
    [`${nacfCentres.length}`, 'NACF centres in the published directory'],
  ];
  return <section className="facts">
    <div className="container facts__inner">
      {items.map(([value, label]) => <div className="fact" key={label}><strong>{value}</strong><span>{label}</span></div>)}
    </div>
  </section>;
}

function Work() {
  return <section className="section work">
    <div className="container">
      <SectionHead kicker="Our work" title={<>A life of faith,<br /><em>lived on campus.</em></>} copy="Evangelism, discipleship, leadership and mission are not programmes on the edge of student life. They are the shape of a fellowship learning to follow Jesus." action={<ArrowLink href="/programmes/">Programmes &amp; ministry</ArrowLink>} />
      <div className="work__mosaic">
        {programmes.map((item, index) => <a href="/programmes/" className={`work__tile work__tile--${index + 1}`} key={item.number}>
          <Media src={item.image} alt={item.alt} />
          <span className="work__shade" />
          <span className="work__content"><span className="work__num">{item.number}</span><strong>{item.title}</strong><span>{item.text}</span><Icon name="upRight" size={18} /></span>
        </a>)}
      </div>
    </div>
  </section>;
}

function Leaders() {
  return <section className="leaders">
    <div className="container">
      <div className="leaders__head">
        <div><Kicker light>Leadership</Kicker><h2>Students leading<br /><em>students.</em></h2></div>
        <div><p>NIFES is a student movement. National student officials help mobilise fellow students for the vision, working alongside staff and associates.</p><ArrowLink href="/national-student-leaders/" light>Meet the student leaders</ArrowLink></div>
      </div>
      <div className="leaders__grid">
        {studentLeaders.map((person, index) => <ProfileCard key={person.name} person={person} students index={index + 1} />)}
        <div className="leaders__staff">
          <p className="kicker kicker--light">National management</p>
          <h3>{managementTeam.length} directors serving the national work.</h3>
          <p>Finance, missions, campus ministry, research and associates — a team supporting the movement behind the scenes.</p>
          <ArrowLink href="/management-team/" light>Meet the management team</ArrowLink>
        </div>
      </div>
    </div>
  </section>;
}

function Voices() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];
  const move = (delta) => setIndex((current) => (current + delta + testimonials.length) % testimonials.length);
  return <section className="section voices">
    <div className="container voices__grid">
      <div className="voices__aside">
        <Kicker>Voices from the movement</Kicker>
        <h2>Lives shaped<br /><em>through fellowship.</em></h2>
        <p>Students and graduates describe what NIFES has meant for their faith, confidence and service.</p>
        <ArrowLink href="/stories/">Read all stories</ArrowLink>
      </div>
      <div className="voices__stage">
        <div className="voices__quote-mark" aria-hidden="true">“</div>
        <blockquote key={item.name}>
          <p>{item.quote}</p>
          <footer><strong>{item.name}</strong><span>{item.context}</span></footer>
        </blockquote>
        <div className="voices__controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous story"><Icon name="arrowLeft" /></button>
          <span><b>{String(index + 1).padStart(2, '0')}</b> / {String(testimonials.length).padStart(2, '0')}</span>
          <button type="button" onClick={() => move(1)} aria-label="Next story"><Icon name="arrow" /></button>
        </div>
      </div>
    </div>
  </section>;
}

function Journal() {
  const featured = articles[18];
  const picks = [articles[14], articles[11], articles[8]];
  return <section className="section journal">
    <div className="container">
      <SectionHead kicker="The reading room" title={<>Words for<br /><em>the journey.</em></>} copy="Biblical reflections and student-centred resources for life on campus and beyond." action={<ArrowLink href="/blog/">All stories &amp; articles</ArrowLink>} />
      <div className="journal__grid">
        <ArticleCard article={featured} variant="feature" />
        <div className="journal__list">{picks.map((article, index) => <ArticleCard article={article} variant="row" index={index + 2} key={article.slug} />)}</div>
      </div>
    </div>
  </section>;
}

function Events() {
  const upcoming = events.find((event) => event.date === null) || events[0];
  const past = events.filter((event) => event.date !== null).slice(0, 2);
  return <section className="section events-home">
    <div className="container">
      <SectionHead kicker="Gatherings" title={<>Come and<br /><em>be together.</em></>} copy="Conferences, prayer gatherings and campus events that shape the movement." action={<ArrowLink href="/upcoming-events/">Events &amp; conferences</ArrowLink>} />
      <div className="events-home__grid">
        <a href={upcoming.href} className="event-feature">
          <Media src={upcoming.image} alt={upcoming.alt} />
          <span className="event-feature__veil" />
          <span className="event-feature__content">
            <span className="event-feature__status"><i />{upcoming.status}</span>
            <strong>{upcoming.title}</strong>
            <span>{upcoming.description}</span>
            <span className="event-feature__link">View event information <Icon name="arrow" size={15} /></span>
          </span>
        </a>
        <div className="events-home__list">
          {past.map((event) => <a href={event.href} key={event.slug} className="event-row">
            <Media src={event.image} alt={event.alt} />
            <span><small>{event.date}</small><strong>{event.title}</strong><span>{event.status}</span></span>
            <Icon name="arrow" size={17} />
          </a>)}
          <div className="events-home__note"><Icon name="calendar" size={18} /><p>Dates and venues are published only when confirmed by the national office.</p></div>
        </div>
      </div>
    </div>
  </section>;
}

function Partners() {
  return <section className="partners">
    <div className="container partners__grid">
      <article className="partner">
        <a className="partner__hit" href="/ifes/" aria-label="Explore the IFES partnership" />
        <div className="partner__media"><Media src="/assets/photos/gathering-outdoor.jpg" alt="NIFES students gathered outdoors" /></div>
        <div className="partner__copy"><Kicker light>Our global family</Kicker><h2>Locally rooted.<br /><em>Globally connected.</em></h2><p>NIFES is affiliated with the International Fellowship of Evangelical Students, working in partnership with national movements worldwide to reach the student world for Christ.</p><ArrowLink href="/ifes/" light>Explore IFES</ArrowLink></div>
      </article>
      <article className="partner partner--nacf">
        <a className="partner__hit" href="/nacfnigeria/" aria-label="Find a NACF centre" />
        <div className="partner__media"><Media src="/assets/photos/students-group.jpg" alt="NIFES students standing together" /></div>
        <div className="partner__copy"><Kicker light>After graduation</Kicker><h2>A fellowship that<br /><em>keeps growing.</em></h2><p>NACF connects NIFES graduates in Christian fellowship, prayer and service across Nigeria and around the world.</p><ArrowLink href="/nacfnigeria/" light>Find a NACF centre</ArrowLink></div>
      </article>
    </div>
  </section>;
}

export default function HomePage() {
  return <main id="main-content" className="home-page">
    <Hero />
    <Ticker />
    <Intro />
    <Manifesto />
    <Strategies />
    <HistoryBand />
    <Facts />
    <Work />
    <Leaders />
    <Voices />
    <Journal />
    <Events />
    <Partners />
    <CtaBand title={<>There is a place for you<br /><em>in the work.</em></>} copy="Pray, serve, give or connect with a NIFES fellowship in your area." primary={{ href: '/get-involved/', label: 'Get involved' }} secondary={{ href: '/contact-us/', label: 'Talk with NIFES' }} />
  </main>;
}
