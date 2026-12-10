import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  areas,
  articles,
  aim,
  brand,
  cardinalStrategies,
  coreValues,
  distinctives,
  councilGroups,
  doctrinalBasis,
  dream,
  events,
  history,
  managementTeam,
  mediaTracks,
  mission,
  nacfCentres,
  nacfInternational,
  objectives,
  offices,
  programmes,
  philosophyParagraphs,
  routeMeta,
  stakeholders,
  studentLeaders,
  testimonials,
  vision,
} from './data';

const A = ({ href, children, className = '', ...props }) => <a className={className} href={href} {...props}>{children}</a>;

function Icon({ name, size = 18, className = '' }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', className };
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    upRight: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    chevron: <path d="m6 9 6 6 6-6" />,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></>,
    phone: <path d="M6.5 3.5 9 3l2 4-2 1.5a13 13 0 0 0 6.5 6.5L17 13l4 2-.5 2.5c-.3 1.5-1.7 2.5-3.2 2.2C10.5 18.2 5.8 13.5 4.3 6.7 4 5.2 5 3.8 6.5 3.5Z" />,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.4" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    book: <><path d="M4 5.5c0-1 1-1.5 2.5-1.5H20v15H6.5C5 19 4 18.5 4 17.5Z" /><path d="M4 16.5c0-1 1-1.5 2.5-1.5H20" /><path d="M8 7h8" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    play: <><path d="m9 6 9 6-9 6V6Z" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    chevronRight: <path d="m9 18 6-6-6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    external: <><path d="M14 4h6v6" /><path d="m20 4-9 9" /><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" /></>,
  };
  return <svg {...common}>{paths[name] || paths.arrow}</svg>;
}

function ButtonLink({ href, children, variant = 'primary', external = false, className = '', ...props }) {
  return <A href={href} className={`button button-${variant} ${className}`} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...props}>
    <span>{children}</span><Icon name={external ? 'upRight' : 'arrow'} size={17} />
  </A>;
}

const aboutLinks = [
  ['About NIFES', '/about-us/'], ['Our history', '/our-history/'], ['Our distinctiveness', '/our-distinctive/'],
  ['Core values', '/core-values/'], ['Doctrinal basis', '/our-doctrinal-statement/'], ['Our philosophy', '/our-philosophy/'], ['Governing Council', '/governingcouncil/'],
];
const workLinks = [
  ['Programmes & ministry', '/programmes/'], ['Areas & zones', '/areas-zones/'], ['Events & conferences', '/upcoming-events/'],
  ['NIFES Associates (NACF)', '/nacfnigeria/'], ['Partnership with IFES', '/ifes/'],
];
const peopleLinks = [
  ['National Management Team', '/management-team/'], ['National Student Leaders', '/national-student-leaders/'], ['Area leadership', '/governingcouncil/'],
];
const resourceLinks = [
  ['News & articles', '/blog/'], ['Student stories', '/stories/'], ['Event gallery', '/event-visitation-gallery/'],
  ['Life Playlist', '/life-playlist/'], ['National Links', '/national-links/'],
];
const navGroups = [
  { label: 'About', links: aboutLinks },
  { label: 'Our work', links: workLinks },
  { label: 'Leadership', links: peopleLinks },
  { label: 'Resources', links: resourceLinks },
];

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState('');
  const menuToggleRef = useRef(null);
  useEffect(() => {
    document.body.classList.toggle('menu-is-open', open);
    return () => document.body.classList.remove('menu-is-open');
  }, [open]);
  const closeMenus = () => { setOpen(false); setDropdown(''); };
  useEffect(() => {
    if (!open) return undefined;
    const menu = document.getElementById('mobile-navigation');
    const getFocusable = () => [...(menu?.querySelectorAll('a[href], button:not([disabled]), summary') || [])]
      .filter((element) => element.getClientRects().length > 0);
    const keyHandler = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setDropdown('');
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = getFocusable();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    getFocusable()[0]?.focus();
    window.addEventListener('keydown', keyHandler);
    return () => {
      window.removeEventListener('keydown', keyHandler);
      menuToggleRef.current?.focus();
    };
  }, [open]);
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <div className="topline">
      <div className="container topline-inner">
        <span>A movement of Christ-like students in Nigeria</span>
        <A href="/ifes/" className="topline-link">Part of a worldwide student movement <Icon name="upRight" size={13} /></A>
      </div>
    </div>
    <header className="site-header">
      <div className="container header-inner">
        <A href="/" className="brand-lockup" aria-label="NIFES home" onClick={closeMenus}>
          <img src="/assets/brand/nifes-logo.png" alt="NIFES logo" width="54" height="54" />
          <span className="brand-words"><strong>NIFES</strong><small>Nigeria Fellowship of<br />Evangelical Students</small></span>
        </A>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navGroups.map((group) => <div className="nav-group" key={group.label}>
            <button className={`nav-trigger ${dropdown === group.label ? 'is-open' : ''}`} aria-expanded={dropdown === group.label} aria-controls={`nav-dropdown-${group.label.toLowerCase().replace(/\s+/g, '-')}`} onClick={() => setDropdown(dropdown === group.label ? '' : group.label)}>
              {group.label}<Icon name="chevron" size={14} />
            </button>
            {dropdown === group.label && <div className="nav-dropdown" id={`nav-dropdown-${group.label.toLowerCase().replace(/\s+/g, '-')}`}>
              <p className="dropdown-label">Explore {group.label.toLowerCase()}</p>
              {group.links.map(([label, href]) => <A href={href} key={href} onClick={closeMenus}>{label}<Icon name="upRight" size={14} /></A>)}
            </div>}
          </div>)}
          <A href="/blog/" className="nav-direct" onClick={closeMenus}>News</A>
        </nav>
        <ButtonLink href="/get-involved/" className="header-cta">Get involved</ButtonLink>
        <button ref={menuToggleRef} className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>
    </header>
    <div className={`mobile-nav-shell ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <button className="mobile-backdrop" tabIndex={-1} aria-label="Close navigation" onClick={closeMenus} />
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
        <div className="mobile-nav-head"><span>Explore NIFES</span><button onClick={closeMenus} aria-label="Close menu"><Icon name="close" /></button></div>
        {navGroups.map((group) => <details className="mobile-nav-group" key={group.label}>
          <summary>{group.label}<Icon name="chevron" size={15} /></summary>
          <div className="mobile-nav-links">{group.links.map(([label, href]) => <A href={href} key={href} onClick={closeMenus}>{label}</A>)}</div>
        </details>)}
        <A href="/blog/" className="mobile-nav-single" onClick={closeMenus}>News & stories<Icon name="arrow" size={16} /></A>
        <A href="/contact-us/" className="mobile-nav-single" onClick={closeMenus}>Contact<Icon name="arrow" size={16} /></A>
        <ButtonLink href="/get-involved/" className="mobile-nav-cta" onClick={closeMenus}>Get involved</ButtonLink>
        <div className="mobile-nav-foot">Students reaching students for Christ.</div>
      </nav>
    </div>
  </>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-main container">
      <div className="footer-brand">
        <A href="/" className="brand-lockup footer-lockup">
          <img src="/assets/brand/nifes-logo.png" alt="NIFES logo" width="54" height="54" />
          <span className="brand-words"><strong>NIFES</strong><small>Nigeria Fellowship of<br />Evangelical Students</small></span>
        </A>
        <p>Reaching students with the gospel and preparing them to serve the campus, Church and society with godly values.</p>
        <div className="social-links" aria-label="NIFES social media">
          <A href={brand.social.facebook} target="_blank" rel="noreferrer" aria-label="NIFES on Facebook">f</A>
          <A href={brand.social.x} target="_blank" rel="noreferrer" aria-label="NIFES on X">𝕏</A>
          <A href={brand.social.instagram} target="_blank" rel="noreferrer" aria-label="NIFES on Instagram">◎</A>
        </div>
      </div>
      <div className="footer-col"><h3>Discover</h3><A href="/about-us/">About NIFES</A><A href="/our-history/">Our history</A><A href="/our-distinctive/">Our distinctiveness</A><A href="/our-doctrinal-statement/">What we believe</A><A href="/ifes/">IFES partnership</A></div>
      <div className="footer-col"><h3>Ministry</h3><A href="/programmes/">Programmes</A><A href="/areas-zones/">Areas & zones</A><A href="/upcoming-events/">Events</A><A href="/nacfnigeria/">NACF</A><A href="/national-student-leaders/">Student leaders</A></div>
      <div className="footer-col footer-contact"><h3>Connect</h3><A href={`mailto:${brand.email}`}><Icon name="mail" size={16} />{brand.email}</A><A href="tel:+2348162852239"><Icon name="phone" size={16} />{brand.phone}</A><p className="footer-address"><Icon name="pin" size={16} />NIFES House, Plot 132 Crescent,<br />Associated Estate, Karimo, Abuja FCT.</p><A href="/contact-us/" className="footer-cta">Contact the national office <Icon name="arrow" size={15} /></A></div>
    </div>
    <div className="footer-bottom"><div className="container footer-bottom-inner">
      <span>© {new Date().getFullYear()} Nigeria Fellowship of Evangelical Students</span>
      <span className="footer-bottom-links"><A href="/privacy-page/">Privacy</A><A href="/terms-of-reference/">Terms</A><A href="/sitemap.xml">Sitemap</A></span>
    </div></div>
  </footer>;
}

function SiteLayout({ children }) {
  return <><SiteHeader />{children}<Footer /></>;
}

function SiteImage({ src, alt, className = '', fallback = '/assets/photos/prayer-gathering.jpg', loading = 'lazy' }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return <img src={failed ? fallback : src} alt={alt} className={className} loading={loading} decoding="async" fetchPriority={loading === 'eager' ? 'high' : 'auto'} onError={() => setFailed(true)} />;
}

function PageHero({ eyebrow, title, description, image, imageAlt, crumb = 'NIFES', className = '' }) {
  return <section className={`page-hero ${image ? 'page-hero-with-image' : ''} ${className}`}>
    <div className="container page-hero-grid">
      <div className="page-hero-copy">
        <div className="breadcrumb"><A href="/">Home</A><span>/</span><span>{crumb}</span></div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="page-hero-description">{description}</p>}
      </div>
      {image && <div className="page-hero-visual"><SiteImage src={image} alt={imageAlt || ''} loading="eager" /><span className="photo-stamp">NIFES · Nigeria</span></div>}
    </div>
  </section>;
}

function SectionHeading({ eyebrow, title, description, align = 'left', light = false }) {
  return <div className={`section-heading align-${align} ${light ? 'section-heading-light' : ''}`}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{description && <p>{description}</p>}
  </div>;
}

function InlineLink({ href, children, external = false }) {
  return <A href={href} className="inline-link" {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{children}<Icon name={external ? 'upRight' : 'arrow'} size={16} /></A>;
}

function Notice({ children, tone = 'note' }) {
  return <div className={`notice notice-${tone}`}><span className="notice-mark" aria-hidden="true">i</span><p>{children}</p></div>;
}

function HomePage() {
  return <main id="main-content" className="home-page">
    <section className="home-hero">
      <div className="container home-hero-grid">
        <div className="home-hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />A national movement, rooted on campus</p>
          <h1>Christ-like students.<br /><em>Transformed</em> campuses.</h1>
          <p className="hero-lede">We reach students with the gospel, form disciples of Jesus and prepare graduates to serve the campus, Church and society with godly values.</p>
          <div className="hero-actions"><ButtonLink href="/about-us/">Discover NIFES</ButtonLink><ButtonLink href="/programmes/" variant="text">Explore our work</ButtonLink></div>
          <div className="hero-note"><span className="hero-note-line" /><span>Student-led. Scripture-shaped. Interdenominational.</span></div>
        </div>
        <div className="home-hero-visual">
          <SiteImage src="/assets/photos/hero-gathering.jpg" alt="Students gathered in prayer and worship at a NIFES national meeting" loading="eager" />
          <div className="hero-image-shade" />
          <div className="hero-photo-caption"><span className="caption-kicker">Together in fellowship</span><span>Faith formed on campus, lived for the world.</span></div>
          <div className="hero-photo-index">01 <span /> 04</div>
        </div>
      </div>
      <div className="container hero-bottom-row"><span>Since 1968</span><span>Evangelism · Discipleship · Leadership · Missions</span><A href="/our-history/">A goodly heritage <Icon name="arrow" size={15} /></A></div>
    </section>

    <section className="identity-strip"><div className="container identity-strip-grid">
      <span><b>01</b> Evangelical</span><span><b>02</b> Interdenominational</span><span><b>03</b> Campus-based</span><span><b>04</b> Student-led</span>
    </div></section>

    <section className="section section-intro container">
      <div className="intro-side"><p className="eyebrow">Who we are</p><span className="intro-mark">N<br />F</span></div>
      <div className="intro-copy"><h2>A fellowship of students reaching students for Christ.</h2><p>The Nigeria Fellowship of Evangelical Students is an indigenous, non-governmental and interdenominational movement of evangelical Christian students in Nigeria’s tertiary institutions. We create spaces for students to encounter Scripture, grow in faith and serve their communities.</p><InlineLink href="/about-us/">Read about NIFES</InlineLink></div>
      <div className="intro-image"><SiteImage src="/assets/photos/prayer-gathering.jpg" alt="Students gathered at a NIFES meeting" /><span className="image-caption">Life together, shaped by the Word.</span></div>
    </section>

    <section className="vision-section">
      <div className="container vision-grid">
        <div className="vision-intro"><p className="eyebrow eyebrow-light">A clear calling</p><h2>Our vision<br />and mission.</h2><p>Everything we do begins with a shared conviction: students can know Jesus and carry His values into every part of life.</p><InlineLink href="/about-us/">The NIFES story</InlineLink></div>
        <article className="statement-card"><span className="statement-number">01 / VISION</span><p>{vision}</p><A href="/about-us/" aria-label="Read about the NIFES vision">↗</A></article>
        <article className="statement-card statement-card-mission"><span className="statement-number">02 / MISSION</span><p>{mission}</p><A href="/our-distinctive/" aria-label="Read about the NIFES mission">↗</A></article>
      </div>
    </section>

    <section className="section strategies-section container">
      <SectionHeading eyebrow="How we serve" title={<>Four commitments.<br />One student movement.</>} description="Our cardinal strategies bring the NIFES vision to life on campus and beyond." />
      <div className="strategy-grid">{cardinalStrategies.map((item) => <A href="/programmes/" key={item.number} className="strategy-item">
        <span className="strategy-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.short}</p></div><span className="strategy-arrow"><Icon name="upRight" /></span>
      </A>)}</div>
      <div className="strategy-footer"><span>Our cardinal strategies</span><InlineLink href="/programmes/">See how we work</InlineLink></div>
    </section>

    <section className="story-band">
      <div className="story-band-image"><SiteImage src="/assets/photos/fellowship-speaker.jpg" alt="A NIFES conference speaker sharing a message with students" /><span className="story-image-note">NIFES gathering · Official image</span></div>
      <div className="story-band-copy"><p className="eyebrow">A goodly heritage</p><h2>From a small beginning to a shared national calling.</h2><p>NIFES was formally inaugurated on 31 August 1968, when eleven evangelical student groups gathered in Ilorin to adopt a constitution and serve students across Nigeria.</p><InlineLink href="/our-history/">Walk through our history</InlineLink><div className="story-band-foot"><span>Ilorin, Kwara State</span><span>31.08.1968</span></div></div>
    </section>

    <section className="section stakeholders-section container">
      <div className="stakeholders-heading"><p className="eyebrow">A shared work</p><h2>Students, staff<br />and associates.</h2><p>NIFES brings distinct gifts together in a partnership of mutual respect and spiritual purpose.</p><InlineLink href="/our-philosophy/">Read our philosophy</InlineLink></div>
      <div className="stakeholder-list">{stakeholders.map((item, index) => <article className="stakeholder-row" key={item.title}><span className="stakeholder-index">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="stakeholder-small-mark" aria-hidden="true">✳</span></article>)}</div>
    </section>

    <section className="quote-section">
      <div className="container quote-grid"><div className="quote-marker">“</div><blockquote><p>{testimonials[0].quote}</p><footer><strong>{testimonials[0].name}</strong><span>{testimonials[0].context}</span></footer></blockquote><div className="quote-aside"><span className="eyebrow eyebrow-light">A student’s story</span><p>Real growth. Real fellowship. A life of service.</p><InlineLink href="/stories/">Read more stories</InlineLink></div></div>
    </section>

    <section className="section latest-section container">
      <div className="latest-heading"><SectionHeading eyebrow="From the NIFES archive" title="Words for the journey." description="Biblical reflections and student-centred resources for life on campus and beyond." /><InlineLink href="/blog/">All stories & articles</InlineLink></div>
      <div className="latest-grid">{[articles[18], articles[14], articles[11]].map((article, index) => <ArticleCard article={article} key={article.slug} index={index + 1} />)}</div>
    </section>

    <section className="home-cta"><div className="container home-cta-inner"><div><p className="eyebrow eyebrow-light">Take your next step</p><h2>Be part of what God is doing among students.</h2><p>Pray, serve, give or connect with a NIFES fellowship in your area.</p></div><div className="cta-buttons"><ButtonLink href="/get-involved/" variant="light">Get involved</ButtonLink><ButtonLink href="/contact-us/" variant="outline-light">Talk with NIFES</ButtonLink></div></div></section>
  </main>;
}

function AboutPage() {
  return <main id="main-content">
    <PageHero eyebrow="About NIFES" crumb="About" title="A movement for students, shaped by the gospel." description="NIFES is an indigenous, non-governmental and interdenominational fellowship of evangelical Christian students in Nigeria’s tertiary institutions." image="/assets/photos/fellowship-speaker.jpg" imageAlt="A speaker sharing a message at a NIFES gathering" />
    <section className="section container about-glance"><div className="about-glance-title"><p className="eyebrow">Our identity</p><h2>Students reaching students for Christ.</h2></div><div className="about-glance-copy"><p>Through small-group Bible studies, evangelism, prayer meetings, large-group gatherings, biblical discipleship, leadership training and conferences, NIFES helps students grow in faith and serve others.</p><p>We recognise and identify with the witness of the Church in Nigeria and around the world. We are interdenominational in membership and do not align ourselves with a particular denomination.</p><InlineLink href="/our-distinctive/">What makes NIFES distinct</InlineLink></div></section>
    <section className="about-statement-section"><div className="container about-statement-grid"><div className="about-statement-image"><SiteImage src="/assets/photos/prayer-gathering.jpg" alt="Students gathered for prayer during a NIFES meeting" /></div><div><p className="eyebrow">Our vision</p><h2>{vision}</h2><div className="thin-rule" /><p className="eyebrow">Our mission</p><p className="mission-copy">{mission}</p></div></div></section>
    <section className="section container dream-section"><div className="dream-label"><p className="eyebrow">Our dream</p><span>VISION<br />IN PRACTICE</span></div><div><h2>A fellowship formed to send.</h2><p>{dream}</p></div></section>
    <section className="history-teaser"><div className="container history-teaser-inner"><div><p className="eyebrow eyebrow-light">Rooted in a goodly heritage</p><h2>From student groups in the 1950s to a national movement inaugurated in 1968.</h2></div><ButtonLink href="/our-history/" variant="light">Explore our history</ButtonLink></div></section>
    <section className="section container about-pillars"><SectionHeading eyebrow="Our foundations" title="Conviction, community and calling." /><div className="pillars-grid"><A href="/core-values/" className="pillar-link"><span>01</span><h3>Core values</h3><p>Scripture, discipleship, integrity and mission.</p><Icon name="arrow" /></A><A href="/our-doctrinal-statement/" className="pillar-link"><span>02</span><h3>What we believe</h3><p>The biblical convictions that guide NIFES.</p><Icon name="arrow" /></A><A href="/our-philosophy/" className="pillar-link"><span>03</span><h3>How we work</h3><p>Students, staff and associates in partnership.</p><Icon name="arrow" /></A><A href="/ifes/" className="pillar-link"><span>04</span><h3>Our global family</h3><p>Affiliation with the International Fellowship of Evangelical Students.</p><Icon name="arrow" /></A></div></section>
  </main>;
}

function HistoryPage() {
  return <main id="main-content"><PageHero eyebrow="Our history" crumb="About / History" title="A goodly heritage." description="NIFES did not begin with us or with our immediate generation. Its story grew from a shared evangelical witness among students across Nigeria and West Africa." image="/assets/photos/conference-worship.jpg" imageAlt="A NIFES conference gathering" />
    <section className="section container history-intro"><div><p className="eyebrow">Our beginnings</p><h2>Many students. A shared vision.</h2></div><div><p>The official history traces the beginnings of evangelical student witness in Nigeria to the early 1950s. Students who had encountered Christian fellowship in secondary school met Christian lecturers for prayer, Bible study and fellowship, particularly at the University of Ibadan. More groups followed.</p><p>NIFES was formally inaugurated on 31 August 1968 at Bishop Smith Memorial College, Ilorin, after representatives of eleven evangelical groups adopted a constitution and committed themselves to the work among Nigerian post-secondary students.</p></div></section>
    <section className="timeline-section"><div className="container"><SectionHeading eyebrow="Landmark moments" title="A movement takes shape." description="The following milestones are drawn from the NIFES history page." /><ol className="history-timeline">{history.map((item) => <li key={item.year}><span className="timeline-year">{item.year}</span><div className="timeline-dot" /><div className="timeline-body"><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol></div></section>
    <section className="history-footnote container"><p><strong>Further reading</strong> — The official history points to <em>God’s Response to Nigeria – The Story of NIFES</em> by S. E. Ifere for detailed documentation through the early 1990s.</p><InlineLink href="/national-links/">Explore national resources</InlineLink></section>
  </main>;
}

function DistinctivenessPage() {
  return <main id="main-content"><PageHero eyebrow="Our distinctiveness" crumb="About / Distinctiveness" title="Campus-rooted. Church-connected. Gospel-centred." description="The way NIFES serves students grows from a distinctive place in the Church and on campus." image="/assets/photos/student-reflection.jpg" imageAlt="A student in a reflective moment at a NIFES gathering" />
    <section className="section container"><div className="distinctive-lede"><p className="eyebrow">What distinguishes us</p><h2>A fellowship with a clear place and purpose.</h2><p>These convictions are drawn from NIFES’ published statement of distinctiveness. Together they shape the Fellowship’s campus ministry and relationships with students, churches and the wider IFES movement.</p></div><div className="distinctive-list">{distinctives.map((item) => <article className="distinctive-row" key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><Icon name="upRight" size={18} /></article>)}</div></section>
    <section className="band-quote"><div className="container"><p className="eyebrow eyebrow-light">Our operating principle</p><h2>Students reaching students for Christ.</h2><InlineLink href="/our-philosophy/">Read our philosophy</InlineLink></div></section>
  </main>;
}

function ValuesPage() {
  return <main id="main-content"><PageHero eyebrow="Core values" crumb="About / Values" title="The convictions that shape our life together." description="Our values are rooted in Scripture and guide the way NIFES forms students for service." image="/assets/photos/prayer-gathering.jpg" imageAlt="Students gathered at a NIFES meeting" />
    <section className="section container values-layout"><div className="values-sidebar"><p className="eyebrow">Our commitments</p><h2>Faith in practice.</h2><p>These commitments come from the NIFES Core Values page and are presented here in a clear, readable form.</p><InlineLink href="/our-doctrinal-statement/">Read our doctrinal basis</InlineLink></div><div className="values-list">{coreValues.map((value, index) => <article key={value.title}><span>0{index + 1}</span><div><h3>{value.title}</h3><p>{value.text}</p></div></article>)}</div></section>
  </main>;
}

function PhilosophyPage() {
  return <main id="main-content"><PageHero eyebrow="Our philosophy" crumb="About / Philosophy" title="Students reaching students." description="NIFES’ ministry is built on partnership: students, staff and associates serving faithfully in their respective spheres." image="/assets/photos/fellowship-speaker.jpg" imageAlt="A speaker at a NIFES national gathering" />
    <section className="section container philosophy-content"><div className="philosophy-big"><p className="eyebrow">Our basic principle</p><h2>“Students reaching students”</h2><p>Students are the focus of the NIFES vision and the primary witnesses among their peers.</p></div><div className="philosophy-text">{philosophyParagraphs.map((text) => <p key={text}>{text}</p>)}<Notice>NIFES describes its work as a partnership of mutual respect, with spiritual authority and responsibility exercised in each person’s area of competence.</Notice></div></section>
    <section className="section partnership-section"><div className="container"><SectionHeading eyebrow="A shared movement" title="Different roles. One shared purpose." description="NIFES recognises the complementary contributions of students, staff and associates." /><div className="partnership-grid">{stakeholders.map((item, i) => <article key={item.title}><span>0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
  </main>;
}

function DoctrinePage() {
  return <main id="main-content"><PageHero eyebrow="What we believe" crumb="About / Doctrinal basis" title="Our doctrinal basis." description="A clear statement of faith and commitment to evangelical truth is central to NIFES’ identity and witness." />
    <section className="section container doctrine-intro"><div><p className="eyebrow">Why it matters</p><h2>United by the truth of Scripture.</h2></div><div><p>NIFES describes a doctrinal basis as a collection of summarised statements on biblical doctrines to which a group subscribes and which guards its operations. It helps the Fellowship cross denominational and ethnic barriers and remain united in the truth of Scripture.</p><p>The statements below are a faithful, lightly edited rendering of the published NIFES doctrinal basis.</p></div></section>
    <section className="doctrine-list-section"><div className="container"><ol className="doctrine-list">{doctrinalBasis.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></li>)}</ol></div></section>
    <section className="section container doctrine-objectives"><div className="doctrine-aim"><p className="eyebrow">Aim of NIFES</p><h2>{aim}</h2></div><div><p className="eyebrow">Objectives</p><ol>{objectives.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>)}</ol></div></section>
  </main>;
}

function ProfileImage({ person, className = '' }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [person.image]);
  const showFallback = failed || !person.image;
  return <div className={`profile-image ${className}`}>{showFallback ? <div className="profile-fallback" role="img" aria-label={`Initials ${person.initials} for ${person.name}`}>{person.initials}</div> : <img src={person.image} alt={`Portrait of ${person.name}`} loading="lazy" onError={() => setFailed(true)} />}</div>;
}

function LeadershipPage({ students = false }) {
  const people = students ? studentLeaders : managementTeam;
  return <main id="main-content"><PageHero eyebrow={students ? 'National student leadership' : 'National management'} crumb={students ? 'Leadership / Students' : 'Leadership / Management'} title={students ? 'Students leading students.' : 'Leadership in service of the movement.'} description={students ? 'The national student officials help motivate and mobilise fellow students for the NIFES vision.' : 'Meet the national management team listed on the official NIFES website.'} image={students ? '/assets/photos/hero-gathering.jpg' : '/assets/photos/fellowship-speaker.jpg'} imageAlt={students ? 'Students gathered in worship at a national NIFES meeting' : 'A speaker at a NIFES national gathering'} />
    <section className="section container leadership-section"><div className="leadership-heading"><SectionHeading eyebrow={students ? 'National student officials' : 'National Management Team'} title={students ? 'A student-led witness.' : 'The people serving the work.'} description={students ? 'The names and study details below reflect the published national student leaders page. Academic level and office-holder details may have changed since that page was last updated.' : 'Positions are reproduced from the NIFES management page as accessed for this redesign. Biographies were not published on the source page.'} /><A href="/governingcouncil/" className="subtle-link">View governance <Icon name="arrow" size={16} /></A></div>
      {students && <Notice>Student leaders’ academic level is shown as listed on the source page and should be confirmed before publication as current information.</Notice>}
      {!students && <Notice tone="warning">The Management Team page lists Mr. Kayode Adunola as National Director; the Governing Council page lists Rex Onuh as National Director / Council Secretary. NIFES should confirm the current appointment before publication.</Notice>}
      <div className={`profile-grid ${students ? 'student-profile-grid' : ''}`}>{people.map((person, index) => <article className="profile-card" key={person.name}>
        <ProfileImage person={person} />
        <div className="profile-copy"><span className="profile-index">0{index + 1}</span><p className="profile-role">{person.position}</p><h3>{person.name}</h3>
          {students && <p className="profile-study">{person.course}<br />{person.school}<br /><small>{person.level}</small></p>}
        </div>
      </article>)}</div>
      {!students && <p className="directory-note">The published leadership page did not include biographies for these roles. No biographies have been added here.</p>}
    </section>
  </main>;
}

function CouncilPage() {
  return <main id="main-content"><PageHero eyebrow="Governance" crumb="Leadership / Governance" title="Serving the Fellowship with stewardship." description="The following names and roles appear on the published Governing Council page. Please confirm the current composition with the national office before relying on this listing." image="/assets/photos/conference-worship.jpg" imageAlt="A NIFES conference gathering" />
    <section className="section container council-page"><div className="council-intro"><p className="eyebrow">Board & council</p><h2>A broad table of service.</h2><p>The public listing includes trustees, national representatives and area council leadership. This directory preserves the structure and names found on that page; terms and roles may have changed.</p></div>
      <div className="council-groups">{councilGroups.map((group, index) => <section className="council-group" key={group.title}><div className="council-group-title"><span>0{index + 1}</span><h3>{group.title}</h3><p>{group.people.length} listed</p></div><div className="council-people">{group.people.map(([name, role]) => <div className="council-person" key={`${name}-${role}`}><strong>{name}</strong><span>{role}</span></div>)}</div></section>)}</div>
    </section>
  </main>;
}

function ProgrammesPage() {
  return <main id="main-content"><PageHero eyebrow="Our work" crumb="Our work / Programmes" title="The work of forming students for a life of faith and service." description="NIFES’ four cardinal strategies: evangelism, discipleship, leadership development and missions." image="/assets/photos/prayer-gathering.jpg" imageAlt="Students gathered together at a NIFES event" />
    <section className="section container programme-section"><SectionHeading eyebrow="Cardinal strategies" title="Four ways we serve the campus." description="These strategies are taken from the NIFES homepage and are presented here as a connected ministry framework." />
      <div className="programme-list">{programmes.map((item, index) => <article className={`programme-feature ${index % 2 ? 'programme-reverse' : ''}`} key={item.number}><div className="programme-photo"><SiteImage src={item.image} alt={item.alt} /><span>{item.number} / 04</span></div><div className="programme-copy"><span className="programme-number">{item.number}</span><p className="eyebrow">Cardinal strategy</p><h3>{item.title}</h3><p>{item.text}</p><InlineLink href={item.link}>Explore this work</InlineLink></div></article>)}</div>
    </section>
  </main>;
}

function AreasPage() {
  return <main id="main-content"><PageHero eyebrow="Find your area" crumb="Our work / Areas & zones" title="One fellowship across many places." description="NIFES’ published area page names a network of area councils and zones serving students across Nigeria." image="/assets/photos/hero-gathering.jpg" imageAlt="Students gathered at a national fellowship event" />
    <section className="section container areas-section"><div className="areas-intro"><p className="eyebrow">National structure</p><h2>Explore the area network.</h2><p>The NIFES Governing Council page lists the area council chairs shown below. The detailed Areas & Zones source page is an embedded slide deck with incomplete contact details, so this redesign does not reproduce unverified banking or office information.</p></div><div className="area-grid">{areas.map((area, index) => <A className="area-tile" href="/contact-us/" key={area}><span>AREA {String(index + 1).padStart(2, '0')}</span><strong>{area}</strong><span className="area-tile-arrow"><Icon name="upRight" /></span></A>)}</div><Notice>Looking for a local fellowship or a current zone contact? Contact the national office and ask for the latest area directory.</Notice><ButtonLink href="/contact-us/">Ask for a local connection</ButtonLink></section>
  </main>;
}

function NACFPage() {
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All areas');
  const filtered = useMemo(() => nacfCentres.filter((item) => {
    const text = `${item.area} ${item.zone} ${item.centre} ${item.coordinator} ${item.meeting}`.toLowerCase();
    return text.includes(query.toLowerCase()) && (area === 'All areas' || item.area === area);
  }), [query, area]);
  const grouped = useMemo(() => areas.map((name) => ({ name, rows: filtered.filter((item) => item.area === name) })).filter((item) => item.rows.length), [filtered]);
  return <main id="main-content"><PageHero eyebrow="NIFES Associates" crumb="NACF / Nigeria" title="A fellowship that keeps growing beyond campus." description="The NIFES Associates Community Fellowship (NACF) helps graduates remain connected in Christian fellowship and service." image="/assets/photos/fellowship-speaker.jpg" imageAlt="A NIFES speaker addressing a gathered audience" />
    <section className="section container nacf-intro"><div><p className="eyebrow">Associates Community Fellowship</p><h2>Faithful community after graduation.</h2></div><div><p>NIFES describes staff and associates as partners who help equip students to reach other students with the gospel. The published NACF Nigeria page lists centres, coordinators and meeting details across area groupings.</p><p className="directory-status">Directory details below are transcribed from the public NIFES listing. The source page gives no last-updated date, so please confirm contacts and meeting arrangements before travelling.</p></div></section>
    <section className="nacf-directory-section"><div className="container"><div className="directory-toolbar"><div><p className="eyebrow">Nigeria centre directory</p><h2>Find a NACF centre.</h2></div><span className="directory-count">{filtered.length} centres listed in this view</span></div>
      <div className="directory-filters"><label className="search-field"><Icon name="search" /><span className="sr-only">Search centres</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a centre, zone or coordinator" /></label><label className="select-field"><span className="sr-only">Filter by area</span><select value={area} onChange={(event) => setArea(event.target.value)}><option>All areas</option>{areas.map((item) => <option key={item}>{item}</option>)}</select><Icon name="chevron" /></label></div>
      {grouped.length ? <div className="nacf-area-groups">{grouped.map((group) => <details className="nacf-area-group" key={group.name} open={area !== 'All areas' || !!query}><summary><span>{group.name} Area</span><span>{group.rows.length} centres <Icon name="chevron" size={15} /></span></summary><div className="nacf-centre-grid">{group.rows.map((item) => <article className="nacf-centre-card" key={`${item.area}-${item.zone}-${item.centre}`}><div className="centre-topline"><span>{item.zone} zone</span><span className="centre-mark">N</span></div><h3>{item.centre}</h3><p className="centre-coordinator">{item.coordinator}</p><p className="centre-meeting"><Icon name="calendar" size={15} />{item.meeting}{item.time !== 'Not listed' ? ` · ${item.time}` : ''}</p>{(item.contact || '').split(/\s*\/\s*|\s*,\s*|\s+and\s+/i).filter(Boolean).map((number, contactIndex) => <a href={`tel:${number.replace(/[^+\d]/g, '')}`} className="centre-contact" key={`${number}-${contactIndex}`}><Icon name="phone" size={15} />{number}</a>)}{item.email && <a href={`mailto:${item.email}`} className="centre-contact"><Icon name="mail" size={15} />{item.email}</a>}</article>)}</div></details>)}</div> : <div className="empty-state"><p>No centres match that search.</p><button className="text-button" onClick={() => { setQuery(''); setArea('All areas'); }}>Clear filters</button></div>}
      <Notice>Some centre rows in the source are incomplete or inconsistent. Please verify all contacts, locations and meeting schedules with NACF before relying on this directory.</Notice>
    </div></section>
    <section className="section container nacf-international"><SectionHeading eyebrow="NACF beyond Nigeria" title="Associates in the wider world." description="The NIFES website also lists NACF communities in the United Kingdom, South Africa and North America." /><div className="country-links"><A href="/nacf-uk/"><span>01</span><strong>United Kingdom</strong><Icon name="arrow" /></A><A href="/nacf-south-africa/"><span>02</span><strong>South Africa</strong><Icon name="arrow" /></A><A href="/nacf-north-america-usa/"><span>03</span><strong>North America</strong><Icon name="arrow" /></A></div></section>
  </main>;
}

function NACFInternationalPage({ country }) {
  if (country === 'uk') {
    const data = nacfInternational.uk;
    return <main id="main-content"><PageHero eyebrow="NIFES Associates" crumb="NACF / United Kingdom" title={data.title} description="The UK page lists a national executive team and regional leads for the associates community." image="/assets/photos/prayer-gathering.jpg" imageAlt="Students and associates gathered in fellowship" />
      <section className="section container international-directory"><SectionHeading eyebrow="Published leadership" title="A community across regions." description="Names and roles are transcribed from the published NACF UK page; current appointments should be confirmed." /><div className="uk-leader-grid">{data.leaders.map(([name, role], index) => <article key={name}><span>0{index + 1}</span><p>{role}</p><h3>{name}</h3></article>)}</div><div className="regional-leads"><h2>Regional leads</h2>{data.regions.map(([region, lead]) => <div key={region}><strong>{region}</strong><span>{lead}</span></div>)}</div><Notice>The source page includes a gallery labelled NACF UK Conference 2024. The images are archived in the original media library; current conference details were not listed.</Notice></section>
    </main>;
  }
  const data = country === 'south-africa' ? nacfInternational.southAfrica : nacfInternational.northAmerica;
  return <main id="main-content"><PageHero eyebrow="NIFES Associates" crumb={`NACF / ${country === 'south-africa' ? 'South Africa' : 'North America'}`} title={data.title} description="Published leadership and contact information for the NIFES Associates Community Fellowship." image="/assets/photos/prayer-gathering.jpg" imageAlt="People gathered at a NIFES meeting" />
    <section className="section container international-directory"><SectionHeading eyebrow="Published leadership" title="Connect with the community." description="The following details are reproduced from the public NIFES NACF page. Please verify them before contacting or visiting." /><div className="international-people">{data.people.map((person, index) => <article className="international-person" key={person.name}><span className="person-number">0{index + 1}</span><p className="profile-role">{person.position}</p><h3>{person.name}</h3><p>{person.details}</p>{person.email && <a href={`mailto:${person.email}`}><Icon name="mail" size={15} />{person.email}</a>}{person.secondaryEmail && <a href={`mailto:${person.secondaryEmail}`}><Icon name="mail" size={15} />{person.secondaryEmail}</a>}{person.phone && <a href={`tel:${person.phone.replace(/[^+\d]/g, '')}`}><Icon name="phone" size={15} />{person.phone}</a>}</article>)}</div>{country === 'north-america' && <Notice>One role in the official North America listing is internally inconsistent: it describes the same person as both South Africa Secretary and North America PRO. That attribution is shown as unclear here pending confirmation.</Notice>}</section>
  </main>;
}

function ArticleCard({ article, index = 1 }) {
  return <article className={`article-card article-card-${index}`}>
    <A href={`/${article.slug}/`} className="article-image-link" aria-label={`Read ${article.title}`}><SiteImage src={article.image} alt="" /><span className="article-image-arrow"><Icon name="upRight" /></span></A>
    <div className="article-card-content"><div className="article-meta"><span>{article.category}</span><time>{article.date}</time></div><h3><A href={`/${article.slug}/`}>{article.title}</A></h3><p>{article.excerpt}</p><InlineLink href={`/${article.slug}/`}>Read article</InlineLink></div>
  </article>;
}

function BlogPage({ defaultCategory = 'All stories' }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const categories = ['All stories', 'Blog', 'Uncategorized'];
  const visibleArticles = useMemo(() => articles.filter((article) => {
    const matchesText = `${article.title} ${article.excerpt} ${article.author}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'All stories' || article.category === category;
    return matchesText && matchesCategory;
  }), [query, category]);
  return <main id="main-content"><PageHero eyebrow="News & stories" crumb="Resources / News" title="Words for the journey." description="Biblical reflections, student-centred resources and stories from the NIFES archive." image="/assets/photos/hero-gathering.jpg" imageAlt="Students gathered together at a NIFES national meeting" />
    <section className="section container blog-archive"><div className="blog-tools"><div><p className="eyebrow">NIFES reading room</p><h2>Stories & reflections</h2></div><label className="search-field blog-search"><Icon name="search" /><span className="sr-only">Search articles</span><input type="search" placeholder="Search by title or topic" value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
      <div className="filter-tabs" role="group" aria-label="Filter articles by category">{categories.map((item) => <button key={item} className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}<span>{item === 'All stories' ? articles.length : articles.filter((article) => article.category === item).length}</span></button>)}</div>
      {visibleArticles.length ? <div className="article-grid">{visibleArticles.map((article, index) => <ArticleCard article={article} key={article.slug} index={(index % 3) + 1} />)}</div> : <div className="empty-state"><p>No articles match your search.</p><button className="text-button" onClick={() => { setQuery(''); setCategory('All stories'); }}>Clear filters</button></div>}
      <p className="archive-note">This redesigned archive preserves the published article titles, dates and author attributions available on the original NIFES site. Editorial notes identify source content that needs review.</p>
    </section>
  </main>;
}

function ArticlePage({ article }) {
  const [shareLabel, setShareLabel] = useState('Share article');
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: article.title, url });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(url); setShareLabel('Link copied'); setTimeout(() => setShareLabel('Share article'), 2200); }
      else setShareLabel('Copy the page URL to share');
    } catch { setShareLabel('Share cancelled'); setTimeout(() => setShareLabel('Share article'), 1800); }
  };
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3);
  return <main id="main-content" className="article-page">
    <section className="article-top container"><div className="breadcrumb"><A href="/">Home</A><span>/</span><A href="/blog/">News & stories</A><span>/</span><span>Article</span></div><div className="article-heading"><div><p className="eyebrow">Editorial summary · NIFES archive</p><h1>{article.title}</h1><p className="article-dek">{article.excerpt}</p><div className="article-byline"><span>Original author: {article.author}</span><span>{article.date}</span></div></div><button className="share-button" onClick={share}><Icon name="upRight" size={16} />{shareLabel}</button></div></section>
    <div className="article-cover container"><SiteImage src={article.image} alt="" loading="eager" /><span className="article-cover-caption">From the NIFES reading archive</span></div>
    <section className="article-reading container"><article className="reading-column">{article.sections.map((section, index) => <section id={`article-section-${index}`} key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}<div className="article-ending"><span>—</span><p>Continue exploring NIFES reflections and stories.</p><InlineLink href="/blog/">Back to all stories</InlineLink></div><div className="original-source"><p>Original published page</p><A href={article.sourceUrl} target="_blank" rel="noreferrer">View the NIFES archive page <Icon name="upRight" size={15} /></A></div></article><aside className="reading-aside"><p className="eyebrow">On this page</p>{article.sections.map((section, i) => <a href={`#article-section-${i}`} key={section.heading}>{String(i + 1).padStart(2, '0')} &nbsp; {section.heading}</a>)}<div className="aside-cta"><p>Looking for more resources?</p><InlineLink href="/life-playlist/">Visit the Life Playlist</InlineLink></div></aside></section>
    <section className="related-section"><div className="container"><div className="related-heading"><SectionHeading eyebrow="Keep reading" title="More from NIFES." /><InlineLink href="/blog/">Browse all stories</InlineLink></div><div className="related-grid">{related.map((item, index) => <ArticleCard article={item} key={item.slug} index={index + 1} />)}</div></div></section>
  </main>;
}

function TestimonialsPage() {
  return <main id="main-content"><PageHero eyebrow="Student stories" crumb="Resources / Stories" title="Lives shaped through fellowship." description="Students and graduates share how NIFES has helped them grow in faith, service and leadership." image="/assets/photos/student-reflection.jpg" imageAlt="A NIFES student in a moment of reflection" />
    <section className="section container testimonials-page"><SectionHeading eyebrow="Voices from the movement" title="Stories of growth and service." description="These excerpts come from testimonials published on the NIFES homepage. Names and contexts are presented as listed there." /><div className="testimonials-grid">{testimonials.map((item, index) => <blockquote className="testimonial-card" key={item.name}><span className="testimonial-quote-mark">“</span><p>{item.quote}</p><footer><strong>{item.name}</strong><span>{item.context}</span></footer><span className="testimonial-index">0{index + 1}</span></blockquote>)}</div></section>
  </main>;
}

function EventsPage() {
  const upcoming = events.filter((event) => event.date === null);
  const past = events.filter((event) => event.date !== null);
  return <main id="main-content"><PageHero eyebrow="Events & conferences" crumb="Resources / Events" title="Gathering to learn, pray and serve." description="Explore NIFES conferences and gatherings. Current dates are shown only when they are published by NIFES." image="/assets/photos/fellowship-speaker.jpg" imageAlt="A speaker addresses students at a NIFES gathering" />
    <section className="section container events-section"><div className="events-intro"><div><p className="eyebrow">Current information</p><h2>Upcoming gatherings</h2></div><p>The current NIFES events page names the National Delegates Prayer Conference but does not publish a date, venue or registration link. We have not inferred these details.</p></div>
      <div className="upcoming-event-feature">{upcoming.map((event) => <A href={event.href} className="upcoming-event-card" key={event.slug}><div><span className="event-status"><span />{event.status}</span><h3>{event.title}</h3><p>{event.description}</p><span className="event-link">View event information <Icon name="arrow" size={16} /></span></div><div className="upcoming-event-image"><SiteImage src={event.image} alt={event.alt} /><span>NDPC</span></div></A>)}</div>
      <div className="events-intro past-events-intro"><div><p className="eyebrow">Event archive</p><h2>Past gatherings</h2></div><p>Selected events and years explicitly named in NIFES’ published event and media pages.</p></div>
      <div className="past-event-grid">{past.map((event, index) => <A href={event.href} className="past-event-card" key={event.slug}><div className="past-event-image"><SiteImage src={event.image} alt={event.alt} /><span>{event.date}</span></div><div className="past-event-copy"><span>{event.status}</span><h3>{event.title}</h3><p>{event.description}</p><Icon name="arrow" size={17} /></div></A>)}</div>
      <Notice>Conference dates, venues and registration details change. Please check with the NIFES national office for the current official notice.</Notice>
    </section>
  </main>;
}

function EventDetailPage({ event }) {
  return <main id="main-content"><PageHero eyebrow={event.status} crumb="Events / Details" title={event.title} description={event.description} image={event.image} imageAlt={event.alt} />
    <section className="section container event-detail"><div className="event-detail-main"><p className="eyebrow">Event information</p><h2>{event.date ? 'A gathering from the NIFES archive' : 'Current details are not yet published.'}</h2><p>{event.description}</p>{event.date && <dl className="event-facts"><div><dt>Date</dt><dd>{event.date}</dd></div>{event.venue && <div><dt>Venue</dt><dd>{event.venue}</dd></div>}</dl>}{!event.date && <Notice>The source page does not provide a confirmed date, venue, theme or registration link for the next NDPC. This page will be updated when NIFES publishes official details.</Notice>}<div className="event-detail-actions"><ButtonLink href="/contact-us/">Ask the national office</ButtonLink><ButtonLink href="/upcoming-events/" variant="text">Back to events</ButtonLink></div></div><aside className="event-detail-aside"><SiteImage src={event.image} alt={event.alt} /><p>Official NIFES event archive</p></aside></section>
  </main>;
}

function ContactPage() {
  const [message, setMessage] = useState('');
  const [count, setCount] = useState(0);
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const firstName = String(data.get('firstName')).trim();
    const email = String(data.get('email')).trim();
    const phone = String(data.get('phone') || '').trim();
    const body = String(data.get('message')).trim();
    const subject = `NIFES website enquiry — ${firstName}`;
    const mailBody = `Name: ${firstName}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\n${body}`;
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;
    setMessage('Your email application should open with your message prepared. If it does not, email info@nifes.org.ng directly.');
  };
  return <main id="main-content"><PageHero eyebrow="Contact NIFES" crumb="Connect / Contact" title="We’d be glad to hear from you." description="Reach the national office for general enquiries, local fellowship connections, event information and NACF contacts." image="/assets/photos/prayer-gathering.jpg" imageAlt="Students gathered for fellowship" />
    <section className="section container contact-section"><div className="contact-info"><p className="eyebrow">Connect with us</p><h2>Let’s start a conversation.</h2><p>Use the form to prepare an email to the national office, or contact NIFES directly using the details below.</p>
      <a className="contact-method" href={`mailto:${brand.email}`}><span><Icon name="mail" /></span><div><small>Email</small><strong>{brand.email}</strong></div><Icon name="upRight" size={16} /></a>
      <a className="contact-method" href="tel:+2348162852239"><span><Icon name="phone" /></span><div><small>Phone</small><strong>{brand.phone}</strong></div><Icon name="upRight" size={16} /></a>
      <div className="office-list"><h3>National offices</h3>{offices.map((office) => <article key={office.name}><span><Icon name="pin" size={16} /></span><div><strong>{office.name}</strong><p>{office.address}</p><A href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`} target="_blank" rel="noreferrer">Open map search <Icon name="upRight" size={14} /></A></div></article>)}</div>
      <Notice>The original About page lists Abuja and Jos offices, while the Contact page lists Jos only. Both addresses are shown here as published; please confirm current office arrangements before visiting.</Notice>
    </div>
    <div className="contact-form-panel"><div className="contact-form-heading"><span>01 / CONTACT FORM</span><p>Fields marked <b>*</b> are required.</p></div><form onSubmit={handleSubmit}>
      <label>First name <b>*</b><input name="firstName" type="text" required autoComplete="given-name" placeholder="Your name" /></label>
      <label>Email address <b>*</b><input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
      <label>Phone number <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="+234 …" /></label>
      <label>Message <b>*</b><textarea name="message" required maxLength="500" rows="5" placeholder="How can we help?" onChange={(event) => setCount(event.target.value.length)} /></label><div className="form-foot"><span>{count} / 500</span><button type="submit" className="button button-primary"><span>Prepare email</span><Icon name="arrow" size={17} /></button></div>
      <p className="form-privacy">This static website does not store or transmit your message. Your email application opens with a draft addressed to NIFES.</p>{message && <p className="form-feedback" role="status"><Icon name="check" />{message}</p>}
    </form></div></section>
  </main>;
}

function GetInvolvedPage() {
  const ways = [
    { number: '01', title: 'Pray', text: 'Pray for students, campus fellowships, staff and associates as they share the gospel and grow in Christ.', link: '/contact-us/', cta: 'Connect with NIFES' },
    { number: '02', title: 'Give', text: 'Support NIFES’ work through the official online giving channels linked on the giving page.', link: '/godly-investment/', cta: 'Explore giving' },
    { number: '03', title: 'Volunteer', text: 'The published NIFES page invites people to serve as full-time staff, Associate Training Secretaries or volunteers. Contact the national office for current opportunities.', link: '/contact-us/', cta: 'Ask about serving' },
    { number: '04', title: 'Stay connected', text: 'Graduates and associates can connect with NACF and find a local community through the published centre directory.', link: '/nacfnigeria/', cta: 'Explore NACF' },
  ];
  return <main id="main-content"><PageHero eyebrow="Get involved" crumb="Connect / Get involved" title="There is a place for you in the work." description="NIFES is grateful for the associates, partners and friends who pray, give and serve alongside students." image="/assets/photos/hero-gathering.jpg" imageAlt="Students and leaders gathered in fellowship" />
    <section className="section container get-involved-section"><SectionHeading eyebrow="Ways to take part" title="Partner with students." description="NIFES’ published invitation highlights prayer, giving and volunteering. NACF offers a fellowship pathway for graduates." /><div className="involvement-list">{ways.map((way) => <article key={way.number}><span>{way.number}</span><div><h3>{way.title}</h3><p>{way.text}</p><InlineLink href={way.link}>{way.cta}</InlineLink></div></article>)}</div><Notice>Opportunities, giving details and volunteer needs can change. Please contact the national office for current information.</Notice></section>
    <section className="home-cta"><div className="container home-cta-inner"><div><p className="eyebrow eyebrow-light">Join the conversation</p><h2>Have a question or a campus to reach?</h2><p>We can help you find the right NIFES contact.</p></div><ButtonLink href="/contact-us/" variant="light">Contact NIFES</ButtonLink></div></section>
  </main>;
}

function GivingPage() {
  return <main id="main-content"><PageHero eyebrow="Partner with NIFES" crumb="Connect / Giving" title="Give towards a future shaped by godly values." description="The NIFES giving page describes support for training, mission outreach, ministry resources and facilities." image="/assets/photos/prayer-gathering.jpg" imageAlt="A NIFES gathering in prayer" />
    <section className="section container giving-section"><div className="giving-copy"><p className="eyebrow">Why give</p><h2>Invest in students and their calling.</h2><p>Support enables NIFES to organise training and development, mission outreach, discipleship resources and facilities for students. The official page describes giving as voluntary and as a partnership in the work.</p><div className="giving-reasons"><span>Training & development</span><span>Mission outreach</span><span>Discipleship resources</span><span>Facilities & infrastructure</span></div></div><aside className="giving-panel"><p className="eyebrow">Official online channels</p><h3>Choose a verified giving destination.</h3><p>These payment links were published on the NIFES giving page. Confirm the destination and current campaign before completing a transaction.</p><A href="https://flutterwave.com/pay/s8slnlh8c26m" target="_blank" rel="noreferrer" className="giving-link"><span>One-time donation</span><Icon name="upRight" /></A><A href="https://flutterwave.com/pay/g3osf4eyjspb" target="_blank" rel="noreferrer" className="giving-link"><span>Monthly donation</span><Icon name="upRight" /></A><A href="https://conferencecentre.nifes.org.ng/donate/" target="_blank" rel="noreferrer" className="giving-link"><span>Conference Centre development</span><Icon name="upRight" /></A><Notice>The bank account numbers on the old NIFES page are not reproduced here because their current validity requires confirmation from the national office.</Notice></aside></section>
  </main>;
}

function IFESPage() {
  return <main id="main-content"><PageHero eyebrow="Our international family" crumb="About / IFES" title="Part of a worldwide student witness." description="NIFES is affiliated with the International Fellowship of Evangelical Students (IFES), partnering with national movements to reach the student world for Christ." image="/assets/photos/hero-gathering.jpg" imageAlt="Students worshipping together at a national fellowship event" />
    <section className="section container ifes-section"><div className="ifes-mark"><span>IFES</span><small>International Fellowship<br />of Evangelical Students</small></div><div className="ifes-copy"><p className="eyebrow">NIFES and IFES</p><h2>Locally rooted. Globally connected.</h2><p>NIFES’ official About page describes its affiliation with IFES and partnership with other national member movements worldwide in reaching students for Christ. IFES is a global movement of students sharing and living out the good news of Jesus Christ—locally, nationally and globally.</p><p>The relationship is presented here as an affiliation and partnership, as stated by NIFES; no additional partner claims have been added.</p><ButtonLink href={brand.social.ifes} external>Visit IFES</ButtonLink></div></section>
    <section className="ifes-bottom"><div className="container"><p className="eyebrow eyebrow-light">Shared mission</p><h2>Students sharing and living out the good news of Jesus Christ.</h2><p>Learn more about IFES’ global vision and its national movements.</p><ButtonLink href={brand.social.ifes} variant="light" external>Explore IFES worldwide</ButtonLink></div></section>
  </main>;
}

const galleryItems = [
  { image: '/assets/photos/hero-gathering.jpg', alt: 'Students praying together during a NIFES national gathering', caption: 'In prayer and worship', note: 'Official NIFES image' },
  { image: '/assets/photos/fellowship-speaker.jpg', alt: 'A speaker sharing a message with a gathered audience', caption: 'Learning together', note: 'Official NIFES image' },
  { image: '/assets/photos/prayer-gathering.jpg', alt: 'Students gathered at a Scripture engagement meeting', caption: 'Scripture engagement', note: 'NIFES image, 2023' },
  { image: '/assets/photos/student-reflection.jpg', alt: 'A student reflecting during a NIFES meeting', caption: 'A moment of reflection', note: 'NIFES image, 2023' },
  { image: '/assets/photos/conference-worship.jpg', alt: 'Students and a speaker at a conference gathering', caption: 'At a national conference', note: 'Official NIFES image' },
];

function GalleryPage() {
  return <main id="main-content"><PageHero eyebrow="NIFES in pictures" crumb="Resources / Gallery" title="A life of fellowship, in frames." description="Moments of prayer, learning, leadership and community from the NIFES image archive." image="/assets/photos/prayer-gathering.jpg" imageAlt="Students gathered for Scripture engagement" />
    <section className="section container gallery-section"><div className="gallery-intro"><p className="eyebrow">From the archive</p><h2>Campus life. National gatherings. Shared faith.</h2><p>The original gallery names National Missions Conference 2022, Open Day (Jos, 2021 and 2022), Associates Connect and national visits. These are selected NIFES event images gathered during the audit; captions stay descriptive where a specific event link could not be confirmed.</p></div><div className="gallery-grid">{galleryItems.map((item, index) => <figure className={`gallery-item gallery-item-${index + 1}`} key={item.image}><SiteImage src={item.image} alt={item.alt} /><figcaption><span>{item.note}</span><strong>{item.caption}</strong></figcaption></figure>)}</div><div className="gallery-links"><InlineLink href="https://nifes.org.ng/event-visitation-gallery/" external>Open the complete original gallery</InlineLink><InlineLink href="/upcoming-events/">Explore events & conferences</InlineLink></div></section>
  </main>;
}

function LifePlaylistPage() {
  return <main id="main-content"><PageHero eyebrow="NIFES audio archive" crumb="Resources / Life Playlist" title="Listen, learn and reflect." description="Selected conference messages from the NIFES Life Playlist, with links to the original audio archive." image="/assets/photos/fellowship-speaker.jpg" imageAlt="A speaker at a national conference" />
    <section className="section container playlist-section"><div className="playlist-heading"><div><p className="eyebrow">Messages & resources</p><h2>National meetings archive.</h2></div><p>These selected conference recordings link to the NIFES updates media library. The original Life Playlist also includes daily Anchor devotional audio from 2023 and video-message playlists.</p></div><div className="playlist-groups">{[...new Set(mediaTracks.map((track) => track.group))].map((group) => <section className="playlist-group" key={group}><div className="playlist-group-title"><span><Icon name="play" /></span><h3>{group}</h3><small>{mediaTracks.filter((track) => track.group === group).length} recording{mediaTracks.filter((track) => track.group === group).length > 1 ? 's' : ''}</small></div><div className="playlist-tracks">{mediaTracks.filter((track) => track.group === group).map((track, index) => <article className="playlist-track" key={track.file}><span className="track-number">{String(index + 1).padStart(2, '0')}</span><div className="track-copy"><h4>{track.title}</h4><p>{track.speaker}</p></div><audio controls preload="none" aria-label={`Play ${track.title} by ${track.speaker}`}><source src={track.file} /></audio><A href={track.file} download className="track-download" aria-label={`Download ${track.title}`}><Icon name="upRight" size={16} /></A></article>)}</div></section>)}</div><div className="playlist-archive"><div><p className="eyebrow">Full official archive</p><h3>Anchor Devotional &amp; video messages</h3><p>The original archive includes dated devotional recordings from January to December 2023. Some entries have missing or inconsistent media links; use the NIFES source page for the complete listing.</p></div><div className="playlist-archive-links"><A href="https://nifes.org.ng/life-playlist/" target="_blank" rel="noreferrer">Open the complete Life Playlist <Icon name="upRight" size={15} /></A><A href="https://www.youtube.com/playlist?list=PLLD2sc8W8g0PzQ4b6mP-RmNyLg-Bf3aH8" target="_blank" rel="noreferrer">Video messages playlist 1 <Icon name="upRight" size={15} /></A><A href="https://www.youtube.com/playlist?list=PLLD2sc8W8g0Obw7n-c1RiHBwnUt4kuM7i" target="_blank" rel="noreferrer">Video messages playlist 2 <Icon name="upRight" size={15} /></A><A href="https://www.youtube.com/playlist?list=PLLD2sc8W8g0Ot1CH9dQSW2AX4XNqv38lB" target="_blank" rel="noreferrer">Video messages playlist 3 <Icon name="upRight" size={15} /></A></div></div><Notice>Original audio links are served from the NIFES updates media library. File availability depends on the source host.</Notice></section>
  </main>;
}

function NationalLinksPage() {
  return <main id="main-content"><PageHero eyebrow="National resources" crumb="Resources / National Links" title="Equipped for good works." description="Explore NIFES national links and publications, including the 2025 special edition listed on the official site." image="/assets/photos/student-reflection.jpg" imageAlt="A student reflecting during a NIFES gathering" />
    <section className="section container publication-section"><div className="publication-cover"><span>NIFES<br />PUBLICATION</span><strong>Equipped<br />for Good Works</strong><small>National Links · 2025 special</small></div><div className="publication-copy"><p className="eyebrow">National Links</p><h2>Equipped for Good Works.</h2><p>The official National Links page features a 2025 special edition. The source embeds a PDF hosted in the NIFES media library.</p><ButtonLink href="https://nifes.org.ng/wp-content/uploads/2026/01/NL-Special-2025.pdf" external>Open the publication</ButtonLink><p className="publication-note">The PDF will open from the official NIFES website. If the link is unavailable, please contact the national office.</p></div></section>
  </main>;
}

function AppPage() {
  return <main id="main-content"><PageHero eyebrow="Stay connected" crumb="Resources / NIFES App" title="NIFES in your daily rhythm." description="The original app page describes access to devotional and prayer items, community connection and uplifting content. The listing says the app is for Android." image="/assets/photos/student-reflection.jpg" imageAlt="A student reflecting during a NIFES gathering" />
    <section className="section container app-section"><div className="app-copy"><p className="eyebrow">NIFES app</p><h2>Daily resources for a connected fellowship.</h2><p>The public page lists daily devotionals and prayer items, community connection and uplifting content. It does not provide a current, verifiable Play Store URL; the direct transfer link may expire.</p><ul className="check-list"><li><Icon name="check" />Devotional and prayer resources</li><li><Icon name="check" />Ministry updates and community connection</li><li><Icon name="check" />Uplifting content for the NIFES family</li></ul><ButtonLink href="/contact-us/" variant="primary">Ask about app access</ButtonLink></div><div className="app-visual"><div className="app-device"><div className="app-device-top" /><img src="/assets/brand/nifes-logo.png" alt="NIFES logo" /><span className="app-wordmark">Stay rooted.<br /><em>Stay connected.</em></span><small>Devotionals · Prayer<br />Ministry updates</small></div></div></section><div className="container app-note"><Notice>Current Play Store and direct-download links require confirmation from the NIFES Media & IT team. This redesign does not publish the legacy WeTransfer link as a verified download.</Notice></div>
  </main>;
}

function FybFormPage() {
  return <main id="main-content"><PageHero eyebrow="Final Year Brethren" crumb="Connect / FYB form" title="A next step for final-year students." description="The NIFES FYB page links to a Google Form. The source form currently requires sign-in or cookies, so its questions cannot be reliably reproduced here." image="/assets/photos/hero-gathering.jpg" imageAlt="Students gathered at a NIFES event" />
    <section className="section container fyb-section"><div className="fyb-number">FYB<br />NETWORK</div><div><p className="eyebrow">Final Year Brethren</p><h2>Stay connected as you prepare for life after campus.</h2><p>The original Final Year Brethren page contains a Google Forms embed, but the form content was not accessible in the public view. We have not created a replacement form or assumed what information it collects.</p><Notice>Ask the national office for the current Final Year Brethren form link and eligibility details.</Notice><ButtonLink href="/contact-us/">Request the current form</ButtonLink></div></section>
  </main>;
}

function PrivacyPage() {
  const sections = [
    ['Information collected', 'The published policy lists name, email address, area of location (city, state and country) and phone number as information that may be collected.'],
    ['How information is used', 'The policy says information may be used to provide access to the app and website, send newsletters and updates, process online payments and improve services and user experience.'],
    ['Protection and retention', 'The published text states that secure servers, encryption, secure payment gateways and restricted access are used. It also describes retaining account information while an account is active and recurring-payment information for five years. These statements require a current privacy and security review before production use.'],
    ['Sharing and user rights', 'The policy says information is not shared with third parties except service providers, legal obligations or safety-related circumstances. It lists rights to access, correct, delete, object to or restrict processing, and data portability.'],
    ['Contact', 'For questions about privacy, the published page directs users to info@nifes.org.ng.'],
  ];
  return <main id="main-content"><PageHero eyebrow="Privacy" crumb="Legal / Privacy" title="Privacy policy." description="A readable presentation of the privacy information published on the NIFES website. This text should be reviewed by the national office before launch." />
    <section className="section container legal-page"><Notice>The source privacy page refers to both the app and website, but it is not clear whether its data-retention and security descriptions reflect current systems. This redesign does not collect or store form submissions.</Notice><div className="legal-copy"><p>NIFES (the Nigeria Fellowship of Evangelical Students) states that it is committed to protecting privacy and securing personal information when people use its app and website.</p>{sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}<p>For privacy questions, contact <a href="mailto:info@nifes.org.ng">info@nifes.org.ng</a>.</p></div></section>
  </main>;
}

function TermsPage() {
  const terms = [
    ['Purpose', 'The app is described as a platform for daily devotionals and spiritual resources, ministry updates, opportunities to get involved, user interaction and voluntary donations.'],
    ['Audience', 'The published terms name students in secondary and tertiary institutions, NIFES associates and alumni, staff and missionaries, and members of the Christian public.'],
    ['User guidelines', 'The source asks users to engage respectfully, avoid hate speech and harassment, share ministry materials without misrepresenting them, avoid political campaigning and reflect NIFES values.'],
    ['Data and privacy', 'The terms state that the app may collect user information for ministry-related purposes and refer to the Nigeria Data Protection Regulation. See the Privacy Policy for the separate published description.'],
    ['Donations and limitations', 'The source describes giving as voluntary and says the app is not a substitute for personal Bible study, church fellowship or pastoral care.'],
    ['Support and agreement', 'The source directs app users to the NIFES Media & IT team for technical support and says use of the app constitutes agreement to the terms.'],
  ];
  return <main id="main-content"><PageHero eyebrow="Terms" crumb="Legal / Terms of Reference" title="Terms of Reference." description="A concise, accessible presentation of the NIFES App terms published on the official website." />
    <section className="section container legal-page"><Notice>These terms were published for the NIFES app. The national office should confirm that they remain current and apply to this redesigned website.</Notice><div className="legal-copy"><p>The NIFES App is described as a digital platform developed by the Nigeria Fellowship of Evangelical Students to strengthen fellowship, discipleship and ministry engagement.</p>{terms.map(([heading, text], index) => <section key={heading}><h2>{String(index + 1).padStart(2, '0')} · {heading}</h2><p>{text}</p></section>)}</div></section>
  </main>;
}

function CommunityPage() {
  return <main id="main-content"><PageHero eyebrow="Community" crumb="Connect / Community" title="A community that needs thoughtful care." description="The former NIFES WordPress forum is not carried forward as an interactive space in this redesign." image="/assets/photos/prayer-gathering.jpg" imageAlt="A gathering of students in fellowship" />
    <section className="section container community-note"><div><p className="eyebrow">Forum status</p><h2>Moderation before participation.</h2><p>The public forum page observed during the audit contained unrelated spam, including adult-content and betting posts. To protect visitors and the Fellowship, this redesign does not surface or reproduce that material.</p><p>A moderated community area would need current ownership, clear guidelines, reporting tools and a content-review process before it is reopened.</p><ButtonLink href="/contact-us/">Contact NIFES</ButtonLink></div><div className="community-card"><span>COMMUNITY</span><p>Fellowship is built through shared life, prayer and service.</p><InlineLink href="/nacfnigeria/">Connect through NACF</InlineLink></div></section>
  </main>;
}

function EventFallbackPage() {
  return <main id="main-content"><PageHero eyebrow="NIFES resources" crumb="Resources" title="A resource for the NIFES family." description="This page is part of the original NIFES site inventory. Its source content was an embedded resource or a legacy route that could not be fully confirmed." /><section className="section container"><Notice>Please contact the NIFES national office for a current copy or destination for this resource.</Notice><ButtonLink href="/contact-us/">Contact NIFES</ButtonLink></section></main>;
}

function PageNotFound() {
  return <main id="main-content"><section className="not-found container"><p className="eyebrow">404 · Page not found</p><h1>This page has moved.</h1><p>Try the main NIFES pages or return to the homepage.</p><div><ButtonLink href="/">Go to homepage</ButtonLink><ButtonLink href="/blog/" variant="text">Read NIFES stories</ButtonLink></div></section></main>;
}

function normalizedPath(pathname = '/') {
  const noTrailing = pathname.replace(/\/+$/, '');
  return `${noTrailing || ''}/`;
}

export function resolvePage(path = '/') {
  const normalized = normalizedPath(path);
  if (normalized === '/' || normalized === '/home-2/' || normalized === '/home-elem/') return { type: 'home', canonical: '/' };
  if (normalized === '/about-us/') return { type: 'about', canonical: normalized };
  if (normalized === '/our-history/') return { type: 'history', canonical: normalized };
  if (normalized === '/our-distinctive/') return { type: 'distinctive', canonical: normalized };
  if (normalized === '/core-values/') return { type: 'values', canonical: normalized };
  if (normalized === '/our-philosophy/') return { type: 'philosophy', canonical: normalized };
  if (normalized === '/our-doctrinal-statement/') return { type: 'doctrine', canonical: normalized };
  if (normalized === '/management-team/') return { type: 'management', canonical: normalized };
  if (normalized === '/national-student-leaders/') return { type: 'student-leaders', canonical: normalized };
  if (normalized === '/governingcouncil/') return { type: 'council', canonical: normalized };
  if (normalized === '/programmes/' || normalized === '/programs/') return { type: 'programmes', canonical: '/programmes/' };
  if (normalized === '/areas-zones/') return { type: 'areas', canonical: normalized };
  if (normalized === '/nacfnigeria/') return { type: 'nacf', canonical: normalized };
  if (normalized === '/nacf-uk/') return { type: 'nacf-uk', canonical: normalized };
  if (normalized === '/nacf-south-africa/') return { type: 'nacf-south-africa', canonical: normalized };
  if (normalized === '/nacf-north-america-usa/') return { type: 'nacf-north-america', canonical: normalized };
  if (normalized === '/blog/' || normalized === '/news/') return { type: 'blog', canonical: '/blog/' };
  if (normalized === '/category/blog/') return { type: 'blog-category', category: 'Blog', canonical: '/blog/' };
  if (normalized === '/category/uncategorized/') return { type: 'blog-category', category: 'Uncategorized', canonical: '/blog/' };
  if (normalized === '/stories/') return { type: 'stories', canonical: normalized };
  if (normalized === '/upcoming-events/' || normalized === '/events/') return { type: 'events', canonical: '/upcoming-events/' };
  if (normalized.startsWith('/events/') || normalized.startsWith('/upcoming-events/')) {
    const slug = normalized.split('/').filter(Boolean)[1];
    const event = events.find((item) => item.slug === slug);
    return event ? { type: 'event-detail', event, canonical: `/events/${slug}/` } : { type: 'events', canonical: '/upcoming-events/' };
  }
  if (normalized === '/event-visitation-gallery/') return { type: 'gallery', canonical: normalized };
  if (normalized === '/life-playlist/') return { type: 'playlist', canonical: normalized };
  if (normalized === '/national-links/') return { type: 'national-links', canonical: normalized };
  if (normalized === '/get-involved/') return { type: 'get-involved', canonical: normalized };
  if (normalized === '/godly-investment/') return { type: 'giving', canonical: normalized };
  if (normalized === '/contact-us/' || normalized === '/contact/') return { type: 'contact', canonical: '/contact-us/' };
  if (normalized === '/ifes/' || normalized === '/partnerships/') return { type: 'ifes', canonical: '/ifes/' };
  if (normalized === '/nifes-app-version-3/' || normalized === '/nifes-app/') return { type: 'app', canonical: '/nifes-app-version-3/' };
  if (normalized === '/fybform/') return { type: 'fyb', canonical: normalized };
  if (normalized === '/privacy-page/' || normalized === '/privacy-policy/') return { type: 'privacy', canonical: '/privacy-page/' };
  if (normalized === '/terms-of-reference/' || normalized === '/app-terms/') return { type: 'terms', canonical: '/terms-of-reference/' };
  if (normalized === '/community-2/' || normalized === '/community/') return { type: 'community', canonical: '/community-2/' };

  const article = articles.find((item) => normalized === `/${item.slug}/`);
  if (article) return { type: 'article', article, canonical: normalized };
  return { type: '404', canonical: normalized };
}

export function getMetadata(page) {
  const path = page.canonical || '/';
  const fallback = page.type === 'article'
    ? [`${page.article.title} | NIFES`, page.article.excerpt]
    : page.type === 'event-detail'
      ? [`${page.event.title} | NIFES`, page.event.description]
      : page.type === '404'
        ? ['Page not found | NIFES', 'The page you are looking for could not be found. Visit the NIFES homepage or browse our stories.']
        : ['NIFES | Nigeria Fellowship of Evangelical Students', 'The Nigeria Fellowship of Evangelical Students: students reaching students for Christ.'];
  const [title, description] = routeMeta[path] || fallback;
  const imageSource = page.type === 'article'
    ? page.article.image
    : page.type === 'event-detail'
      ? page.event.image
      : '/assets/photos/hero-gathering.jpg';
  const image = /^https?:\/\//.test(imageSource) ? imageSource : `${brand.url}${imageSource}`;
  return { title, description, canonical: `${brand.url}${path}`, image };
}

function updateMetadata(page) {
  const meta = getMetadata(page);
  document.title = meta.title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', meta.description);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', meta.canonical);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  const ogUrl = document.querySelector('meta[property="og:url"]');
  const ogImage = document.querySelector('meta[property="og:image"]');
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  const twitterImage = document.querySelector('meta[name="twitter:image"]');
  if (ogTitle) ogTitle.setAttribute('content', meta.title);
  if (ogDescription) ogDescription.setAttribute('content', meta.description);
  if (ogUrl) ogUrl.setAttribute('content', meta.canonical);
  if (ogImage) ogImage.setAttribute('content', meta.image);
  if (twitterTitle) twitterTitle.setAttribute('content', meta.title);
  if (twitterDescription) twitterDescription.setAttribute('content', meta.description);
  if (twitterImage) twitterImage.setAttribute('content', meta.image);
}

export default function App({ pathname }) {
  const page = resolvePage(pathname ?? window.location.pathname);
  useEffect(() => { updateMetadata(page); }, [page.type, page.canonical, page.article?.slug, page.event?.slug]);
  let content;
  switch (page.type) {
    case 'home': content = <HomePage />; break;
    case 'about': content = <AboutPage />; break;
    case 'history': content = <HistoryPage />; break;
    case 'distinctive': content = <DistinctivenessPage />; break;
    case 'values': content = <ValuesPage />; break;
    case 'philosophy': content = <PhilosophyPage />; break;
    case 'doctrine': content = <DoctrinePage />; break;
    case 'management': content = <LeadershipPage />; break;
    case 'student-leaders': content = <LeadershipPage students />; break;
    case 'council': content = <CouncilPage />; break;
    case 'programmes': content = <ProgrammesPage />; break;
    case 'areas': content = <AreasPage />; break;
    case 'nacf': content = <NACFPage />; break;
    case 'nacf-uk': content = <NACFInternationalPage country="uk" />; break;
    case 'nacf-south-africa': content = <NACFInternationalPage country="south-africa" />; break;
    case 'nacf-north-america': content = <NACFInternationalPage country="north-america" />; break;
    case 'blog': content = <BlogPage />; break;
    case 'blog-category': content = <BlogPage defaultCategory={page.category} />; break;
    case 'article': content = <ArticlePage article={page.article} />; break;
    case 'stories': content = <TestimonialsPage />; break;
    case 'events': content = <EventsPage />; break;
    case 'event-detail': content = <EventDetailPage event={page.event} />; break;
    case 'gallery': content = <GalleryPage />; break;
    case 'playlist': content = <LifePlaylistPage />; break;
    case 'national-links': content = <NationalLinksPage />; break;
    case 'get-involved': content = <GetInvolvedPage />; break;
    case 'giving': content = <GivingPage />; break;
    case 'ifes': content = <IFESPage />; break;
    case 'contact': content = <ContactPage />; break;
    case 'app': content = <AppPage />; break;
    case 'fyb': content = <FybFormPage />; break;
    case 'privacy': content = <PrivacyPage />; break;
    case 'terms': content = <TermsPage />; break;
    case 'community': content = <CommunityPage />; break;
    default: content = <PageNotFound />;
  }
  return <SiteLayout>{content}</SiteLayout>;
}
