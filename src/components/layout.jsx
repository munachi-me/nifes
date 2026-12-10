import React, { useEffect, useRef, useState } from 'react';
import { brand } from '../data';
import { ArrowLink, ButtonLink, Icon } from './ui';

const navGroups = [
  {
    label: 'About',
    blurb: 'Who we are, what we believe and the story that shaped the movement.',
    feature: { image: '/assets/photos/students-group.jpg', kicker: 'A goodly heritage', title: 'From eleven groups in 1968 to a national fellowship.', href: '/our-history/' },
    links: [
      ['About NIFES', '/about-us/'],
      ['Our history', '/our-history/'],
      ['Our distinctiveness', '/our-distinctive/'],
      ['Core values', '/core-values/'],
      ['Doctrinal basis', '/our-doctrinal-statement/'],
      ['Our philosophy', '/our-philosophy/'],
      ['Governing Council', '/governingcouncil/'],
    ],
  },
  {
    label: 'Our work',
    blurb: 'Evangelism, discipleship, leadership and mission across Nigerian campuses.',
    feature: { image: '/assets/photos/gathering-outdoor.jpg', kicker: 'On campus', title: 'The work of forming students for a life of faith and service.', href: '/programmes/' },
    links: [
      ['Programmes & ministry', '/programmes/'],
      ['Areas & zones', '/areas-zones/'],
      ['Events & conferences', '/upcoming-events/'],
      ['NIFES Associates (NACF)', '/nacfnigeria/'],
      ['Partnership with IFES', '/ifes/'],
    ],
  },
  {
    label: 'Leadership',
    blurb: 'The people serving the Fellowship at national, student and governance level.',
    feature: { image: '/assets/photos/worship-close.jpg', kicker: 'Students leading students', title: 'Meet the national student leadership.', href: '/national-student-leaders/' },
    links: [
      ['National Management Team', '/management-team/'],
      ['National Student Leaders', '/national-student-leaders/'],
      ['Governance & council', '/governingcouncil/'],
    ],
  },
  {
    label: 'Resources',
    blurb: 'Stories, teaching, publications and media from the NIFES archive.',
    feature: { image: '/assets/photos/student-portrait.jpg', kicker: 'The reading room', title: 'Words for the journey, from the NIFES archive.', href: '/blog/' },
    links: [
      ['News & articles', '/blog/'],
      ['Student stories', '/stories/'],
      ['Event gallery', '/event-visitation-gallery/'],
      ['Life Playlist', '/life-playlist/'],
      ['National Links', '/national-links/'],
      ['NIFES App', '/nifes-app-version-3/'],
    ],
  },
];

function Brand({ light = false, onClick }) {
  return <a href="/" className={`brand ${light ? 'brand--light' : ''}`} aria-label="NIFES home" onClick={onClick}>
    <img src="/assets/brand/nifes-logo.png" alt="NIFES logo" width="48" height="48" />
    <span className="brand__words"><strong>NIFES</strong><small>Nigeria Fellowship of<br />Evangelical Students</small></span>
  </a>;
}

function DesktopNav({ dropdown, setDropdown }) {
  const navRef = useRef(null);
  useEffect(() => {
    if (!dropdown) return undefined;
    const onPointer = (event) => { if (!navRef.current?.contains(event.target)) setDropdown(''); };
    const onKey = (event) => { if (event.key === 'Escape') setDropdown(''); };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onPointer); document.removeEventListener('keydown', onKey); };
  }, [dropdown, setDropdown]);
  return <nav className="desktop-nav" aria-label="Main navigation" ref={navRef}>
    {navGroups.map((group) => {
      const id = `mega-${group.label.toLowerCase().replace(/\s+/g, '-')}`;
      const open = dropdown === group.label;
      return <div className="nav-group" key={group.label}>
        <button type="button" className={`nav-trigger ${open ? 'is-open' : ''}`} aria-expanded={open} aria-controls={id} onClick={() => setDropdown(open ? '' : group.label)}>
          {group.label}<Icon name="chevron" size={12} />
        </button>
        <div className={`mega ${open ? 'is-open' : ''}`} id={id} aria-hidden={!open}>
          <div className="mega__inner container">
            <div className="mega__links">
              <p className="mega__label">{group.blurb}</p>
              {group.links.map(([label, href], index) => <a href={href} key={href} onClick={() => setDropdown('')}>
                <span>{String(index + 1).padStart(2, '0')}</span>{label}<Icon name="arrow" size={14} />
              </a>)}
            </div>
            <a href={group.feature.href} className="mega__feature" onClick={() => setDropdown('')}>
              <img src={group.feature.image} alt="" loading="lazy" />
              <span className="mega__feature-copy"><small>{group.feature.kicker}</small><strong>{group.feature.title}</strong><span>Explore <Icon name="arrow" size={14} /></span></span>
            </a>
          </div>
        </div>
      </div>;
    })}
    <a href="/contact-us/" className="nav-direct">Contact</a>
  </nav>;
}

function MobileNav({ open, close, toggleRef }) {
  const [section, setSection] = useState('');
  const panelRef = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('nav-is-open');
    const panel = panelRef.current;
    const focusables = () => [...(panel?.querySelectorAll('a[href], button:not([disabled])') || [])].filter((el) => el.getClientRects().length);
    focusables()[0]?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') { close(); return; }
      if (event.key !== 'Tab') return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('nav-is-open');
      document.removeEventListener('keydown', onKey);
      toggleRef.current?.focus();
    };
  }, [open, close]);
  return <div className={`mobile-shell ${open ? 'is-open' : ''}`} aria-hidden={!open}>
    <button type="button" className="mobile-shell__backdrop" aria-label="Close navigation" tabIndex={-1} onClick={close} />
    <div className="mobile-panel" id="mobile-navigation" ref={panelRef} role="dialog" aria-modal="true" aria-label="NIFES navigation">
      <div className="mobile-panel__head">
        <Brand onClick={close} />
        <button type="button" className="mobile-panel__close" onClick={close} aria-label="Close menu"><Icon name="close" size={24} /></button>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navGroups.map((group, groupIndex) => <div className={`mobile-group ${section === group.label ? 'is-open' : ''}`} key={group.label}>
          <button type="button" className="mobile-group__trigger" aria-expanded={section === group.label} onClick={() => setSection(section === group.label ? '' : group.label)}>
            <span className="mobile-group__index">0{groupIndex + 1}</span>
            <span>{group.label}</span>
            <Icon name={section === group.label ? 'close' : 'chevron'} size={18} />
          </button>
          <div className="mobile-group__links">
            <div className="mobile-group__links-inner">
              {group.links.map(([label, href]) => <a href={href} key={href} onClick={close}>{label}<Icon name="arrow" size={15} /></a>)}
            </div>
          </div>
        </div>)}
        <a href="/contact-us/" className="mobile-group__single" onClick={close}><span className="mobile-group__index">05</span>Contact<Icon name="arrow" size={17} /></a>
        <a href="/get-involved/" className="mobile-group__single" onClick={close}><span className="mobile-group__index">06</span>Get involved<Icon name="arrow" size={17} /></a>
      </nav>
      <div className="mobile-panel__foot">
        <p>Students reaching students for Christ.</p>
        <div>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <a href="tel:+2348162852239">{brand.phone}</a>
        </div>
      </div>
    </div>
  </div>;
}

export function SiteHeader() {
  const [dropdown, setDropdown] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <div className="utility-bar">
      <div className="container utility-bar__inner">
        <span>A movement of Christ-like students in Nigeria <i>Est. 1968</i></span>
        <a href="/ifes/">Part of the worldwide IFES movement <Icon name="upRight" size={12} /></a>
      </div>
    </div>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${dropdown ? 'has-mega' : ''}`}>
      <div className="container header__inner">
        <Brand />
        <DesktopNav dropdown={dropdown} setDropdown={setDropdown} />
        <div className="header__actions">
          <a href="/blog/" className="header__news">News</a>
          <ButtonLink href="/get-involved/" className="header__cta">Get involved</ButtonLink>
          <button type="button" ref={menuButtonRef} className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
    <MobileNav open={open} close={() => setOpen(false)} toggleRef={menuButtonRef} />
  </>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="container footer__top">
      <div className="footer__statement">
        <Brand light />
        <p>Reaching students with the gospel, forming disciples of Jesus and preparing graduates to serve the campus, Church and society with godly values.</p>
        <div className="footer__socials" aria-label="NIFES social media">
          <a href={brand.social.facebook} target="_blank" rel="noreferrer" aria-label="NIFES on Facebook">Facebook</a>
          <a href={brand.social.x} target="_blank" rel="noreferrer" aria-label="NIFES on X">X</a>
          <a href={brand.social.instagram} target="_blank" rel="noreferrer" aria-label="NIFES on Instagram">Instagram</a>
        </div>
      </div>
      <div className="footer__col"><h3>Discover</h3><a href="/about-us/">About NIFES</a><a href="/our-history/">Our history</a><a href="/our-distinctive/">Our distinctiveness</a><a href="/core-values/">Core values</a><a href="/our-doctrinal-statement/">What we believe</a><a href="/ifes/">IFES partnership</a></div>
      <div className="footer__col"><h3>Ministry</h3><a href="/programmes/">Programmes</a><a href="/areas-zones/">Areas &amp; zones</a><a href="/upcoming-events/">Events</a><a href="/nacfnigeria/">NACF</a><a href="/national-student-leaders/">Student leaders</a><a href="/godly-investment/">Giving</a></div>
      <div className="footer__col footer__col--contact"><h3>National office</h3>
        <a href={`mailto:${brand.email}`}><Icon name="mail" size={15} />{brand.email}</a>
        <a href="tel:+2348162852239"><Icon name="phone" size={15} />{brand.phone}</a>
        <p><Icon name="pin" size={15} />NIFES House, Plot 132 Crescent,<br />Associated Estate, Karimo,<br />Abuja FCT.</p>
        <ArrowLink href="/contact-us/" light>Contact the office</ArrowLink>
      </div>
    </div>
    <div className="footer__wordmark" aria-hidden="true">NIFES</div>
    <div className="container footer__bottom">
      <span>© {new Date().getFullYear()} Nigeria Fellowship of Evangelical Students</span>
      <span className="footer__legal"><a href="/privacy-page/">Privacy</a><a href="/terms-of-reference/">Terms</a><a href="/sitemap.xml">Sitemap</a></span>
    </div>
  </footer>;
}

export function SiteLayout({ children }) {
  return <><SiteHeader />{children}<Footer /></>;
}
