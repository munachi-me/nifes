import React from 'react';
import { aim, coreValues, distinctives, doctrinalBasis, dream, history, mission, objectives, philosophyParagraphs, stakeholders, vision } from '../data';
import { ArrowLink, ButtonLink, CtaBand, Icon, Kicker, Media, Notice, PageHero, Reveal, SectionHead } from '../components/ui';

export function AboutPage() {
  const foundations = [
    { n: '01', title: 'Core values', copy: 'The biblical convictions that shape our life together.', href: '/core-values/' },
    { n: '02', title: 'What we believe', copy: 'The doctrinal basis, aim and objectives of the Fellowship.', href: '/our-doctrinal-statement/' },
    { n: '03', title: 'How we work', copy: 'Students, staff and associates in a partnership of mutual respect.', href: '/our-philosophy/' },
    { n: '04', title: 'Our global family', copy: 'Affiliated with the International Fellowship of Evangelical Students.', href: '/ifes/' },
  ];
  return <main id="main-content">
    <PageHero kicker="About NIFES" title={<>A movement for students,<br /><em>shaped by the gospel.</em></>} copy="NIFES is an indigenous, non-governmental and interdenominational fellowship of evangelical Christian students in Nigeria’s tertiary institutions." crumb="About" image="/assets/photos/students-group.jpg" imageAlt="NIFES students standing together after a gathering" actions={<><ButtonLink href="/our-history/">Our history</ButtonLink><ArrowLink href="/our-distinctive/">What makes us distinct</ArrowLink></>} />

    <section className="section about-intro">
      <div className="container about-intro__grid">
        <Reveal className="about-intro__label"><Kicker>Our identity</Kicker><h2>Students reaching<br /><em>students for Christ.</em></h2></Reveal>
        <Reveal className="about-intro__copy">
          <p className="lead">Through small-group Bible studies, evangelism, prayer meetings, large-group gatherings, biblical discipleship, leadership training and conferences, NIFES helps students grow in faith and serve others.</p>
          <p>We recognise and identify with the witness of the Church in Nigeria and around the world. We are interdenominational in membership and do not align ourselves with a particular denomination.</p>
          <p>In every student who steps onto campus there is potential to be used by God — in the classroom, in the Church and in society. Today’s students are tomorrow’s leaders.</p>
          <ArrowLink href="/our-philosophy/">How the movement works</ArrowLink>
        </Reveal>
      </div>
    </section>

    <section className="about-statements">
      <div className="container">
        <div className="about-statements__head"><Kicker light>Vision &amp; mission</Kicker><span>Our reason for being</span></div>
        <div className="about-statements__grid">
          <Reveal className="statement-block"><span>01</span><h3>Vision</h3><p>{vision}</p></Reveal>
          <Reveal className="statement-block"><span>02</span><h3>Mission</h3><p>{mission}</p></Reveal>
        </div>
        <div className="about-statements__aim"><span>Aim</span><strong>{aim}</strong></div>
      </div>
    </section>

    <section className="section dream">
      <div className="container dream__grid">
        <div className="dream__aside"><Kicker>Our dream</Kicker><span className="dream__mark">VISION<br />IN PRACTICE</span><Media src="/assets/photos/worship-close.jpg" alt="A NIFES student worshipping during a gathering" /></div>
        <div className="dream__copy"><h2>A fellowship formed<br /><em>to send.</em></h2><p className="dream__text">{dream}</p></div>
      </div>
    </section>

    <section className="section foundations">
      <div className="container">
        <SectionHead kicker="Our foundations" title={<>Conviction, community<br /><em>and calling.</em></>} copy="Four doorways into the convictions and structure that hold the movement together." />
        <div className="foundations__list">
          {foundations.map((item) => <a href={item.href} className="foundation" key={item.n}>
            <span className="foundation__num">{item.n}</span>
            <span className="foundation__title">{item.title}</span>
            <span className="foundation__copy">{item.copy}</span>
            <Icon name="arrow" size={20} />
          </a>)}
        </div>
      </div>
    </section>

    <section className="history-teaser">
      <div className="container history-teaser__inner">
        <div><Kicker light>Rooted in a goodly heritage</Kicker><h2>From student groups in the 1950s to a national movement inaugurated in 1968.</h2></div>
        <ButtonLink href="/our-history/" variant="light">Explore our history</ButtonLink>
      </div>
    </section>
  </main>;
}

export function HistoryPage() {
  return <main id="main-content">
    <PageHero kicker="Our history" title={<>A goodly<br /><em>heritage.</em></>} copy="NIFES did not begin with us or with our immediate generation. Its story grew from a shared evangelical witness among students across Nigeria and West Africa." crumb="About / History" image="/assets/photos/preacher-bw.jpg" imageAlt="A NIFES leader speaking at a conference" meta={[['Inaugurated', '31 August 1968'], ['Founding groups', 'Eleven'], ['First gathering', 'Ilorin, Kwara State']]} />

    <section className="section history-intro">
      <div className="container history-intro__grid">
        <div><Kicker>Our beginnings</Kicker><h2>Many students.<br /><em>A shared vision.</em></h2></div>
        <div>
          <p className="lead">The official history traces the beginnings of evangelical student witness in Nigeria to the early 1950s. Students who had encountered Christian fellowship in secondary school met Christian lecturers for prayer, Bible study and fellowship, particularly at the University of Ibadan. More groups followed.</p>
          <p>NIFES was formally inaugurated on 31 August 1968 at Bishop Smith Memorial College, Ilorin, after representatives of eleven evangelical groups adopted a constitution and committed themselves to the work among Nigerian post-secondary students.</p>
        </div>
      </div>
    </section>

    <section className="timeline-section">
      <div className="container timeline-section__grid">
        <div className="timeline-section__aside"><Kicker light>Landmark moments</Kicker><h2>A movement<br /><em>takes shape.</em></h2><p>The following milestones are drawn from the NIFES history page.</p></div>
        <ol className="timeline">
          {history.map((item, index) => <li key={item.year}>
            <span className="timeline__year">{item.year}</span>
            <span className="timeline__marker"><i /></span>
            <div className="timeline__body"><span className="timeline__index">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></div>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="history-quote">
      <div className="container">
        <Kicker light>Further reading</Kicker>
        <blockquote>“God’s Response to Nigeria — The Story of NIFES”<footer>S. E. Ifere · Detailed documentation through the early 1990s</footer></blockquote>
        <div className="history-quote__actions"><ArrowLink href="/national-links/" light>Explore national resources</ArrowLink><ArrowLink href="/about-us/" light>Back to About NIFES</ArrowLink></div>
      </div>
    </section>
  </main>;
}

export function DistinctivenessPage() {
  return <main id="main-content">
    <PageHero kicker="Our distinctiveness" title={<>Campus-rooted.<br />Church-connected.<br /><em>Gospel-centred.</em></>} copy="The way NIFES serves students grows from a distinctive place in the Church and on campus." crumb="About / Distinctiveness" image="/assets/photos/worship-close.jpg" imageAlt="NIFES students worshipping" meta={[['Focus', 'Tertiary institutions'], ['Membership', 'Interdenominational'], ['Affiliation', 'IFES']]} />

    <section className="section distinctives">
      <div className="container">
        <div className="distinctives__intro"><Kicker>What distinguishes us</Kicker><h2>A fellowship with a clear<br /><em>place and purpose.</em></h2><p>These convictions are drawn from NIFES’ published statement of distinctiveness. Together they shape the Fellowship’s campus ministry and relationships with students, churches and the wider IFES movement.</p></div>
        <div className="distinctives__grid">
          {distinctives.map((item) => <Reveal className="distinctive" key={item.number}>
            <span className="distinctive__num">{item.number}</span>
            <div><h3>{item.title}</h3><p>{item.text}</p></div>
          </Reveal>)}
        </div>
      </div>
    </section>

    <section className="band-quote">
      <div className="container band-quote__inner">
        <Kicker light>Our operating principle</Kicker>
        <h2>Students reaching<br /><em>students for Christ.</em></h2>
        <ArrowLink href="/our-philosophy/" light>Read our philosophy</ArrowLink>
      </div>
    </section>
  </main>;
}

export function ValuesPage() {
  return <main id="main-content">
    <PageHero kicker="Core values" title={<>The convictions that shape<br /><em>our life together.</em></>} copy="Our values are rooted in Scripture and guide the way NIFES forms students for service." crumb="About / Values" image="/assets/photos/prayer-crowd.jpg" imageAlt="NIFES students gathered in prayer" meta={[['Commitments', `${coreValues.length}`], ['Rooted in', 'Scripture'], ['Lived on', 'Campus']]} />

    <section className="section values">
      <div className="container values__grid">
        <aside className="values__aside">
          <Kicker>Our commitments</Kicker>
          <h2>Faith<br /><em>in practice.</em></h2>
          <p>These commitments come from the NIFES Core Values page and are presented here in a clear, readable form.</p>
          <ArrowLink href="/our-doctrinal-statement/">Read our doctrinal basis</ArrowLink>
        </aside>
        <div className="values__list">
          {coreValues.map((value, index) => <Reveal className="value" key={value.title}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <div><h3>{value.title}</h3><p>{value.text}</p></div>
          </Reveal>)}
        </div>
      </div>
    </section>
  </main>;
}

export function PhilosophyPage() {
  return <main id="main-content">
    <PageHero variant="minimal" kicker="Our philosophy" title={<>Students reaching<br /><em>students.</em></>} copy="NIFES’ ministry is built on partnership: students, staff and associates serving faithfully in their respective spheres." crumb="About / Philosophy" meta={[['Principle', 'Student initiative'], ['Partnership', 'Students, staff, associates'], ['Scope', 'National movement']]} />

    <section className="philosophy-hero">
      <div className="container philosophy-hero__grid">
        <div className="philosophy-hero__copy"><p className="philosophy-hero__lead">“Students reaching Students”</p><p>Commitment to student initiative and leadership is fundamental to NIFES’ call as a ministry to students.</p></div>
        <Media src="/assets/photos/student-portrait.jpg" alt="A NIFES student smiling at a gathering" />
      </div>
    </section>

    <section className="section philosophy-body">
      <div className="container philosophy-body__grid">
        <div className="philosophy-body__aside"><Kicker>A working partnership</Kicker><span>Mutual respect.<br />Spiritual authority.<br />Shared responsibility.</span></div>
        <div className="philosophy-body__copy">{philosophyParagraphs.map((paragraph, index) => <p key={paragraph} className={index === 0 ? 'lead' : ''}>{paragraph}</p>)}</div>
      </div>
    </section>

    <section className="roles">
      <div className="container">
        <SectionHead kicker="Who does what" title={<>Three gifts,<br /><em>one calling.</em></>} />
        <div className="roles__grid">{stakeholders.map((item, index) => <Reveal className="role" key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></Reveal>)}</div>
      </div>
    </section>

    <CtaBand tone="indigo" title={<>A movement built<br /><em>on partnership.</em></>} copy="Read the ten distinctives that shape how NIFES serves students, churches and the wider student world." primary={{ href: '/our-distinctive/', label: 'Our distinctiveness' }} secondary={{ href: '/national-student-leaders/', label: 'Student leadership' }} />
  </main>;
}

export function DoctrinePage() {
  return <main id="main-content">
    <PageHero variant="minimal" kicker="Doctrinal basis" title={<>What we<br /><em>believe.</em></>} copy="The biblical convictions that guide NIFES, together with the aim and objectives of the Fellowship." crumb="About / Doctrine" meta={[['Statements', `${doctrinalBasis.length}`], ['Authority', 'Holy Scripture'], ['Aim', 'To win and disciple students for Jesus Christ']]} />

    <section className="section doctrine">
      <div className="container doctrine__grid">
        <aside className="doctrine__aside"><Kicker>The doctrinal basis</Kicker><h2>Grounded in<br /><em>the Word.</em></h2><p>The following statements are reproduced from the published NIFES doctrinal basis.</p><div className="doctrine__aim"><span>Aim</span><strong>{aim}</strong></div></aside>
        <ol className="doctrine__list">{doctrinalBasis.map((statement, index) => <li key={statement}><span>{String(index + 1).padStart(2, '0')}</span><p>{statement}</p></li>)}</ol>
      </div>
    </section>

    <section className="objectives">
      <div className="container">
        <SectionHead kicker="Our objectives" title={<>What that looks like<br /><em>in practice.</em></>} copy="The objectives of the Fellowship as published by NIFES." />
        <div className="objectives__grid">{objectives.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>)}</div>
        <Notice>The doctrinal statements and objectives above are reproduced from the official NIFES publication. Please confirm with the national office that they reflect the Fellowship’s current constitution.</Notice>
      </div>
    </section>
  </main>;
}
