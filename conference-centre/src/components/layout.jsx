import React, { useEffect, useRef, useState } from 'react';
import { brand, nav } from '../data';
import { ArrowLink, ButtonLink, Icon, SocialLinks } from './ui';

export function Brand({ light = false, onClick }) {
  return <a href="/" className={`brand ${light ? 'brand--light' : ''}`} aria-label="NIFES Conference Centre home" onClick={onClick}>
    <img src="/assets/brand/nifes-logo.png" alt="NIFES logo" width="48" height="48" />
    <span className="brand__words"><strong>NIFES</strong><small>Conference Centre</small></span>
  </a>;
}

function DesktopNav({ pathname }) {
  return <nav className="desktop-nav" aria-label="Main navigation">
    {nav.map(([label, href]) => <a key={href} href={href} className={pathname.startsWith(href) ? 'is-active' : ''} aria-current={pathname.startsWith(href) ? 'page' : undefined}>{label}</a>)}
  </nav>;
}

function MobileNav({ open, close, pathname, toggleRef }) {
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
  }, [open, close, toggleRef]);
  return <div className={`mobile-shell ${open ? 'is-open' : ''}`} aria-hidden={!open}>
    <button type="button" className="mobile-shell__backdrop" aria-label="Close navigation" tabIndex={-1} onClick={close} />
    <div className="mobile-panel" id="mobile-navigation" ref={panelRef} role="dialog" aria-modal="true" aria-label="Conference Centre navigation">
      <div className="mobile-panel__head">
        <Brand light onClick={close} />
        <button type="button" className="mobile-panel__close" onClick={close} aria-label="Close menu"><Icon name="close" size={24} /></button>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {nav.map(([label, href], index) => <a key={href} href={href} onClick={close} className={pathname.startsWith(href) ? 'is-active' : ''} aria-current={pathname.startsWith(href) ? 'page' : undefined}>
          <span className="mobile-nav__index">{String(index + 1).padStart(2, '0')}</span>
          <span>{label}</span>
          <Icon name="arrow" size={18} />
        </a>)}
        <a href="/donate/" onClick={close} className={`mobile-nav__donate ${pathname.startsWith('/donate/') ? 'is-active' : ''}`} aria-current={pathname.startsWith('/donate/') ? 'page' : undefined}>
          <span className="mobile-nav__index">06</span>
          <span>Donate</span>
          <Icon name="arrow" size={18} />
        </a>
      </nav>
      <div className="mobile-panel__foot">
        <p>Land of Promise · Kwali, Abuja</p>
        <div>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <a href={`tel:${brand.phoneHref}`}>{brand.phone}</a>
        </div>
        <ButtonLink href="/donate/" variant="primary" onClick={close}>Give to the project</ButtonLink>
      </div>
    </div>
  </div>;
}

export function SiteHeader({ pathname = '/' }) {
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
        <span>NIFES Conference Centre <i>Land of Promise</i></span>
        <a href={brand.nationalUrl} target="_blank" rel="noopener noreferrer">A project of NIFES <Icon name="upRight" size={12} /></a>
      </div>
    </div>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Brand />
        <DesktopNav pathname={pathname} />
        <div className="header__actions">
          <a href="/contact/" className="header__contact">Enquiries</a>
          <ButtonLink href="/donate/" className="header__cta">Donate</ButtonLink>
          <button type="button" ref={menuButtonRef} className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>
    </header>
    <MobileNav open={open} close={() => setOpen(false)} pathname={pathname} toggleRef={menuButtonRef} />
  </>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="container footer__top">
      <div className="footer__statement">
        <Brand light />
        <p>A project of the Nigeria Fellowship of Evangelical Students, building a serene place to train and disciple students at Kwali, Abuja.</p>
        <SocialLinks light />
      </div>
      <div className="footer__col"><h3>Explore</h3><a href="/about/">The Centre</a><a href="/project/">Project</a><a href="/gallery/">Gallery</a><a href="/videos/">Videos</a></div>
      <div className="footer__col"><h3>Support</h3><a href="/donate/">Donate</a><a href="/donate/#online">Online payment</a><a href="/donate/#bank">Bank transfer</a><a href="/contact/">Contact the team</a></div>
      <div className="footer__col footer__col--contact"><h3>Project office</h3>
        <p>{brand.office}</p>
        <a href={`mailto:${brand.email}`}><Icon name="mail" size={15} />{brand.email}</a>
        <a href={`tel:${brand.phoneHref}`}><Icon name="phone" size={15} />{brand.phone}</a>
        <ArrowLink href={brand.mapsUrl} external light>Find the Kwali site</ArrowLink>
      </div>
    </div>
    <div className="footer__wordmark" aria-hidden="true">Land of Promise</div>
    <div className="container footer__bottom">
      <span>© {new Date().getFullYear()} NIFES Conference Centre</span>
      <span className="footer__legal"><a href={brand.nationalUrl} target="_blank" rel="noopener noreferrer">NIFES national website</a><a href="/sitemap.xml">Sitemap</a></span>
    </div>
  </footer>;
}

export function SiteLayout({ children, pathname = '/' }) {
  return <><SiteHeader pathname={pathname} />{children}<Footer /></>;
}
