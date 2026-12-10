import React, { useMemo, useState } from 'react';
import { areas, councilGroups, managementTeam, nacfCentres, nacfInternational, programmes, studentLeaders } from '../data';
import { ArrowLink, ButtonLink, CtaBand, EmptyState, Icon, Kicker, Media, Notice, PageHero, ProfileCard, Reveal, SectionHead } from '../components/ui';

export function ProgrammesPage() {
  return <main id="main-content">
    <PageHero variant="full" kicker="Programmes & ministry" title={<>The work of forming students<br /><em>for a life of faith and service.</em></>} copy="NIFES’ four cardinal strategies: evangelism, discipleship, leadership development and missions." crumb="Our work / Programmes" image="/assets/photos/prayer-crowd.jpg" imageAlt="NIFES students gathered in prayer at a national event" actions={<ButtonLink href="/get-involved/" variant="light">Get involved</ButtonLink>} />

    <section className="section programme-intro">
      <div className="container programme-intro__grid">
        <div><Kicker>Cardinal strategies</Kicker><h2>Four ways we<br /><em>serve the campus.</em></h2></div>
        <div><p className="lead">These strategies are taken from the NIFES homepage and are presented here as a connected ministry framework — each one strengthening the others.</p><p>Evangelism introduces students to Christ. Discipleship helps them grow. Leadership development shapes them to serve. Missions sends them beyond their own campus.</p></div>
      </div>
    </section>

    <section className="programmes">
      <div className="container">
        {programmes.map((item, index) => <article className={`programme ${index % 2 ? 'programme--reverse' : ''}`} key={item.number}>
          <div className="programme__media"><Media src={item.image} alt={item.alt} /><span>{item.number} / 04</span></div>
          <div className="programme__copy">
            <span className="programme__num">{item.number}</span>
            <Kicker>Cardinal strategy</Kicker>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
            <ArrowLink href={item.link}>Explore this work</ArrowLink>
          </div>
        </article>)}
      </div>
    </section>

    <section className="programme-cta">
      <div className="container programme-cta__grid">
        <div><Kicker light>Beyond the campus</Kicker><h2>From the lecture hall<br /><em>to the whole of life.</em></h2></div>
        <div><p>The same four commitments shape NIFES’ work among final-year students, graduates and associates — and connect the movement to the global student witness of IFES.</p><div className="programme-cta__links"><ArrowLink href="/areas-zones/" light>Find an area</ArrowLink><ArrowLink href="/nacfnigeria/" light>NACF centres</ArrowLink><ArrowLink href="/ifes/" light>IFES partnership</ArrowLink></div></div>
      </div>
    </section>
  </main>;
}

export function AreasPage() {
  return <main id="main-content">
    <PageHero kicker="Areas & zones" title={<>One fellowship<br /><em>across many places.</em></>} copy="NIFES’ published area page names a network of area councils and zones serving students across Nigeria." crumb="Our work / Areas" image="/assets/photos/gathering-outdoor.jpg" imageAlt="NIFES students gathered under a tree outdoors" meta={[['Areas listed', `${areas.length}`], ['Coverage', 'Nationwide'], ['Local connection', 'Through the national office']]} />

    <section className="section areas">
      <div className="container areas__grid">
        <aside className="areas__aside"><Kicker>National structure</Kicker><h2>Explore the<br /><em>area network.</em></h2><p>The NIFES Governing Council page lists the area council chairs shown below. The detailed Areas &amp; Zones directory is maintained by the national office. Contact NIFES for current area contacts and local fellowship details.</p><ArrowLink href="/contact-us/">Ask for a local connection</ArrowLink></aside>
        <div className="areas__list">
          {areas.map((area, index) => <a className="area-row" href="/contact-us/" key={area}>
            <span className="area-row__num">{String(index + 1).padStart(2, '0')}</span>
            <strong>{area}</strong>
            <span className="area-row__label">Area council</span>
            <Icon name="arrow" size={18} />
          </a>)}
        </div>
      </div>
      <div className="container"><Notice>Looking for a local fellowship or a current zone contact? Contact the national office and ask for the latest area directory.</Notice></div>
    </section>

    <CtaBand tone="indigo" title={<>Find your place<br /><em>in the movement.</em></>} copy="The national office can connect you with a campus fellowship, area council or NACF community near you." primary={{ href: '/contact-us/', label: 'Contact NIFES' }} secondary={{ href: '/nacfnigeria/', label: 'Browse NACF centres' }} />
  </main>;
}

export function NACFPage() {
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All areas');
  const filtered = useMemo(() => nacfCentres.filter((item) => {
    const text = `${item.area} ${item.zone} ${item.centre} ${item.coordinator} ${item.meeting}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (area === 'All areas' || item.area === area);
  }), [query, area]);
  const grouped = useMemo(() => areas.map((name) => ({ name, rows: filtered.filter((item) => item.area === name) })).filter((item) => item.rows.length), [filtered]);
  const clear = () => { setQuery(''); setArea('All areas'); };
  return <main id="main-content">
    <PageHero kicker="NIFES Associates" title={<>A fellowship that keeps<br /><em>growing beyond campus.</em></>} copy="The NIFES Associates Community Fellowship (NACF) helps graduates remain connected in Christian fellowship and service." crumb="NACF / Nigeria" image="/assets/photos/students-group.jpg" imageAlt="NIFES students standing together" meta={[['Centres listed', `${nacfCentres.length}`], ['Area groups', `${areas.length}`], ['Also in', 'UK · South Africa · North America']]} />

    <section className="section nacf-intro">
      <div className="container nacf-intro__grid">
        <div><Kicker>Associates Community Fellowship</Kicker><h2>Faithful community<br /><em>after graduation.</em></h2></div>
        <div><p className="lead">NIFES describes staff and associates as partners who help equip students to reach other students with the gospel.</p><p>The published NACF Nigeria page lists centres, coordinators and meeting details across area groupings. Use the directory below to find a community near you.</p><p className="nacf-intro__status"><Icon name="clock" size={15} />Directory details are reproduced from the published NIFES listing. Please confirm contacts and meeting arrangements with the local centre before travelling.</p></div>
      </div>
    </section>

    <section className="directory">
      <div className="container">
        <div className="directory__head">
          <div><Kicker>Nigeria centre directory</Kicker><h2>Find a NACF centre.</h2></div>
          <span className="directory__count">{filtered.length} centres in this view</span>
        </div>
        <div className="directory__tools">
          <label className="search-field"><Icon name="search" size={17} /><span className="sr-only">Search centres</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a centre, zone or coordinator" /></label>
          <label className="select-field"><span className="sr-only">Filter by area</span><select value={area} onChange={(event) => setArea(event.target.value)}><option>All areas</option>{areas.map((item) => <option key={item}>{item}</option>)}</select><Icon name="chevron" size={14} /></label>
        </div>
        {grouped.length ? <div className="directory__groups">
          {grouped.map((group) => <section className="directory-group" key={group.name}>
            <div className="directory-group__head"><h3>{group.name}<span> Area</span></h3><span>{group.rows.length} centre{group.rows.length > 1 ? 's' : ''}</span></div>
            <div className="directory-group__grid">{group.rows.map((item) => <article className="centre" key={`${item.area}-${item.zone}-${item.centre}`}>
              <div className="centre__top"><span>{item.zone} zone</span><span className="centre__mark">N</span></div>
              <h4>{item.centre}</h4>
              <p className="centre__coordinator">{item.coordinator}</p>
              <p className="centre__meeting"><Icon name="calendar" size={14} />{item.meeting}{item.time !== 'Not listed' ? ` · ${item.time}` : ''}</p>
              <div className="centre__contacts">
                {(item.contact || '').split(/\s*\/\s*|\s*,\s*|\s+and\s+/i).filter(Boolean).map((number, contactIndex) => <a href={`tel:${number.replace(/[^+\d]/g, '')}`} key={`${number}-${contactIndex}`}><Icon name="phone" size={14} />{number}</a>)}
                {item.email && <a href={`mailto:${item.email}`}><Icon name="mail" size={14} />{item.email}</a>}
              </div>
            </article>)}</div>
          </section>)}
        </div> : <EmptyState onClear={clear}>No centres match that search.</EmptyState>}
        <Notice>Some centre rows in the source are incomplete or inconsistent. Please verify all contacts, locations and meeting schedules with NACF before relying on this directory.</Notice>
      </div>
    </section>

    <section className="section nacf-world">
      <div className="container">
        <SectionHead kicker="NACF beyond Nigeria" title={<>Associates in<br /><em>the wider world.</em></>} copy="The NIFES website also lists NACF communities in the United Kingdom, South Africa and North America." />
        <div className="nacf-world__links">
          <a href="/nacf-uk/"><span>01</span><strong>United Kingdom</strong><Icon name="arrow" /></a>
          <a href="/nacf-south-africa/"><span>02</span><strong>South Africa</strong><Icon name="arrow" /></a>
          <a href="/nacf-north-america-usa/"><span>03</span><strong>North America</strong><Icon name="arrow" /></a>
        </div>
      </div>
    </section>
  </main>;
}

export function NACFInternationalPage({ country }) {
  if (country === 'uk') {
    const data = nacfInternational.uk;
    return <main id="main-content">
      <PageHero kicker="NIFES Associates" title={<>NACF United<br /><em>Kingdom.</em></>} copy="The UK page lists a national executive team and regional leads for the associates community." crumb="NACF / United Kingdom" image="/assets/photos/prayer-crowd.jpg" imageAlt="NIFES associates gathered in fellowship" meta={[['Executive', `${data.leaders.length}`], ['Regions', `${data.regions.length}`], ['Community', 'NACF UK']]} />
      <section className="section international">
        <div className="container">
          <SectionHead kicker="Published leadership" title="A community across regions." copy="Names and roles are reproduced from the published NACF UK page. Contact the community for current appointments." />
          <div className="international__leaders">{data.leaders.map(([name, role], index) => <article key={name}><span>{String(index + 1).padStart(2, '0')}</span><p>{role}</p><h3>{name}</h3></article>)}</div>
          <div className="regions">
            <h2>Regional leads</h2>
            <div className="regions__grid">{data.regions.map(([region, lead]) => <div key={region}><strong>{region}</strong><span>{lead}</span></div>)}</div>
          </div>
          <Notice>NACF UK gathered for its 2024 conference. Contact the community for current conference dates and regional details.</Notice>
          <div className="international__back"><ArrowLink href="/nacfnigeria/">Back to NACF Nigeria</ArrowLink></div>
        </div>
      </section>
    </main>;
  }
  const data = country === 'south-africa' ? nacfInternational.southAfrica : nacfInternational.northAmerica;
  const label = country === 'south-africa' ? 'South Africa' : 'North America';
  return <main id="main-content">
    <PageHero kicker="NIFES Associates" title={<>{data.title}</>} copy="Published leadership and contact information for the NIFES Associates Community Fellowship." crumb={`NACF / ${label}`} image="/assets/photos/students-group.jpg" imageAlt="People gathered at a NIFES meeting" meta={[['Community', data.title], ['Region', label], ['Contact', 'Published directory']]} />
    <section className="section international">
      <div className="container">
        <SectionHead kicker="Published leadership" title="Connect with the community." copy="The following details are reproduced from the public NIFES NACF page. Please verify them before contacting or visiting." />
        <div className="international__people">{data.people.map((person, index) => <article className="international-person" key={person.name}>
          <span className="international-person__num">{String(index + 1).padStart(2, '0')}</span>
          <p className="international-person__role">{person.position}</p>
          <h3>{person.name}</h3>
          <p>{person.details}</p>
          <div className="international-person__contacts">
            {person.email && <a href={`mailto:${person.email}`}><Icon name="mail" size={15} />{person.email}</a>}
            {person.secondaryEmail && <a href={`mailto:${person.secondaryEmail}`}><Icon name="mail" size={15} />{person.secondaryEmail}</a>}
            {person.phone && <a href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}><Icon name="phone" size={15} />{person.phone}</a>}
          </div>
        </article>)}</div>
        {country === 'north-america' && <Notice>One role in the official North America listing is internally inconsistent: it describes the same person as both South Africa Secretary and North America PRO. That attribution is shown as unclear here pending confirmation.</Notice>}
        <div className="international__back"><ArrowLink href="/nacfnigeria/">Back to NACF Nigeria</ArrowLink></div>
      </div>
    </section>
  </main>;
}

export function ManagementPage() {
  return <main id="main-content">
    <PageHero kicker="National management" title={<>Leadership in service<br /><em>of the movement.</em></>} copy="Meet the national management team listed on the official NIFES website." crumb="Leadership / Management" image="/assets/photos/worship-wide.jpg" imageAlt="A NIFES national gathering" meta={[['Team', `${managementTeam.length} directors`], ['Base', 'National office'], ['Governance', 'Governing Council']]} />
    <section className="section leadership">
      <div className="container">
        <SectionHead kicker="National Management Team" title="The people serving the work." copy="Positions are reproduced from the published NIFES management page. Biographies were not included in the source listing." action={<ArrowLink href="/governingcouncil/">View governance</ArrowLink>} />
        <Notice tone="warning">The Management Team page lists Mr. Kayode Adunola as National Director; the Governing Council page lists Rex Onuh as National Director / Council Secretary. NIFES should confirm the current appointment before publication.</Notice>
        <div className="profiles profiles--management">{managementTeam.map((person, index) => <ProfileCard key={person.name} person={person} index={index + 1} />)}</div>
        <p className="directory-note">The published leadership page did not include biographies for these roles. No biographies have been added here.</p>
      </div>
    </section>
  </main>;
}

export function StudentLeadersPage() {
  return <main id="main-content">
    <PageHero kicker="National student leadership" title={<>Students leading<br /><em>students.</em></>} copy="The national student officials help motivate and mobilise fellow students for the NIFES vision." crumb="Leadership / Students" image="/assets/photos/worship-close.jpg" imageAlt="NIFES students worshipping together" meta={[['Officials', `${studentLeaders.length}`], ['Elected by', 'Students'], ['Movement', 'NIFES national']]} />
    <section className="section leadership">
      <div className="container">
        <SectionHead kicker="National student officials" title="A student-led witness." copy="The names and study details below reflect the published national student leaders page. Academic level and office-holder details may have changed since that page was last updated." action={<ArrowLink href="/management-team/">Management team</ArrowLink>} />
        <Notice>Student leaders’ academic levels are shown as listed in the published NIFES directory.</Notice>
        <div className="profiles profiles--students">{studentLeaders.map((person, index) => <ProfileCard key={person.name} person={person} students index={index + 1} />)}</div>
      </div>
    </section>
    <CtaBand tone="indigo" title={<>Student initiative<br /><em>is the heartbeat.</em></>} copy="NIFES is committed to student leadership grounded in biblical principles, from the campus group to the national level." primary={{ href: '/our-philosophy/', label: 'Our philosophy' }} secondary={{ href: '/governingcouncil/', label: 'Governance' }} />
  </main>;
}

export function CouncilPage() {
  return <main id="main-content">
    <PageHero variant="minimal" kicker="Governance" title={<>Serving the Fellowship<br /><em>with stewardship.</em></>} copy="The following names and roles appear on the published Governing Council page. Please confirm the current composition with the national office before relying on this listing." crumb="Leadership / Governance" meta={[['Groups', `${councilGroups.length}`], ['Listed people', `${councilGroups.reduce((total, group) => total + group.people.length, 0)}`], ['Source', 'Published council page']]} />
    <section className="section council">
      <div className="container council__grid">
        <aside className="council__aside"><Kicker>Board &amp; council</Kicker><h2>A broad table<br /><em>of service.</em></h2><p>The public listing includes trustees, national representatives and area council leadership. This directory preserves the structure and names found on that page; terms and roles may have changed.</p><ArrowLink href="/contact-us/">Confirm a role</ArrowLink></aside>
        <div className="council__groups">
          {councilGroups.map((group, index) => <section className="council-group" key={group.title}>
            <div className="council-group__head"><span>{String(index + 1).padStart(2, '0')}</span><h3>{group.title}</h3><p>{group.people.length} listed</p></div>
            <div className="council-group__people">{group.people.map(([name, role]) => <div key={`${name}-${role}`}><strong>{name}</strong><span>{role}</span></div>)}</div>
          </section>)}
        </div>
      </div>
    </section>
  </main>;
}
