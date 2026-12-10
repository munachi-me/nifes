import React, { useEffect, useState } from 'react';

const iconPaths = {
  arrow: <><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></>,
  arrowLeft: <><path d="M20 12H5" /><path d="m11 18-6-6 6-6" /></>,
  upRight: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
  chevronRight: <path d="m9 18 6-6-6-6" />,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h10" /></>,
  close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></>,
  phone: <path d="M6.5 3.5 9 3l2 4-2 1.5a13 13 0 0 0 6.5 6.5L17 13l4 2-.5 2.5c-.3 1.5-1.7 2.5-3.2 2.2C10.5 18.2 5.8 13.5 4.3 6.7 4 5.2 5 3.8 6.5 3.5Z" />,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.4" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  book: <><path d="M4 5.5c0-1 1-1.5 2.5-1.5H20v15H6.5C5 19 4 18.5 4 17.5Z" /><path d="M4 16.5c0-1 1-1.5 2.5-1.5H20" /><path d="M8 7h8" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="1" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  play: <path d="m9 6 9 6-9 6V6Z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  external: <><path d="M14 4h6v6" /><path d="m20 4-9 9" /><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" /></>,
  quote: <><path d="M10 11H5.5A4.5 4.5 0 0 1 10 6.5V5" /><path d="M19 11h-4.5A4.5 4.5 0 0 1 19 6.5V5" /><path d="M10 11v3a5 5 0 0 1-5 5" /><path d="M19 11v3a5 5 0 0 1-5 5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 21h16" /></>,
  heart: <path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" /><path d="M16 5.2a3.5 3.5 0 0 1 0 6.6" /><path d="M17.5 14.1c2.4.7 4 2.9 4 5.9" /></>,
};

export function Icon({ name, size = 18, className = '', strokeWidth = 1.6 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{iconPaths[name] || iconPaths.arrow}</svg>;
}

export function Kicker({ children, light = false, className = '', marker = true }) {
  return <p className={`kicker ${light ? 'kicker--light' : ''} ${className}`}>{marker && <span className="kicker__mark" aria-hidden="true" />}{children}</p>;
}

export function ButtonLink({ href, children, variant = 'primary', external = false, className = '', icon = true, ...props }) {
  return <a href={href} className={`btn btn--${variant} ${className}`} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...props}>
    <span>{children}</span>{icon && <Icon name={external ? 'upRight' : 'arrow'} size={16} />}
  </a>;
}

export function ArrowLink({ href, children, external = false, light = false, className = '', ...props }) {
  return <a href={href} className={`arrow-link ${light ? 'arrow-link--light' : ''} ${className}`} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} {...props}>
    <span>{children}</span><Icon name={external ? 'upRight' : 'arrow'} size={15} />
  </a>;
}

export function SectionHead({ kicker, title, copy, align = 'left', light = false, className = '', action = null, as: Heading = 'h2' }) {
  return <div className={`section-head section-head--${align} ${light ? 'section-head--light' : ''} ${className}`}>
    <div className="section-head__main">
      {kicker && <Kicker light={light}>{kicker}</Kicker>}
      <Heading>{title}</Heading>
    </div>
    {(copy || action) && <div className="section-head__aside">
      {copy && <p>{copy}</p>}
      {action}
    </div>}
  </div>;
}

export function Reveal({ as: Tag = 'div', children, className = '', ...props }) {
  return <Tag className={`reveal ${className}`} {...props}>{children}</Tag>;
}

export function Breadcrumbs({ items = [], light = false }) {
  return <nav className={`breadcrumbs ${light ? 'breadcrumbs--light' : ''}`} aria-label="Breadcrumb">
    {items.map((item, index) => <React.Fragment key={`${item.label}-${index}`}>
      {index > 0 && <span className="breadcrumbs__sep" aria-hidden="true">/</span>}
      {item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}
    </React.Fragment>)}
  </nav>;
}

export function Notice({ children, tone = 'note', title = '' }) {
  return <div className={`notice notice--${tone}`}>
    <span className="notice__mark" aria-hidden="true">i</span>
    <div>{title && <strong>{title}</strong>}<p>{children}</p></div>
  </div>;
}

export function Media({ src, alt, className = '', fallback = '/assets/photos/prayer-gathering.jpg', loading = 'lazy', ...props }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return <img src={failed ? fallback : src} alt={alt} className={className} loading={loading} decoding="async" onError={() => setFailed(true)} {...props} />;
}

export function PageHero({ kicker, title, copy, image, imageAlt, crumb = 'NIFES', variant = 'split', meta = [], actions = null, caption = 'Official NIFES photograph', children }) {
  if (variant === 'full') {
    return <section className="page-hero page-hero--full">
      <Media src={image} alt={imageAlt || ''} loading="eager" />
      <div className="page-hero__veil" aria-hidden="true" />
      <div className="container page-hero__inner">
        <Breadcrumbs light items={[{ label: 'Home', href: '/' }, { label: crumb }]} />
        {kicker && <Kicker light>{kicker}</Kicker>}
        <h1>{title}</h1>
        {copy && <p className="page-hero__copy">{copy}</p>}
        {actions && <div className="page-hero__actions">{actions}</div>}
      </div>
    </section>;
  }
  if (variant === 'minimal') {
    return <section className="page-hero page-hero--minimal">
      <div className="container">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: crumb }]} />
        <div className="page-hero__minimal-grid">
          <div>
            {kicker && <Kicker>{kicker}</Kicker>}
            <h1>{title}</h1>
          </div>
          <div className="page-hero__minimal-aside">
            {copy && <p>{copy}</p>}
            {meta.length > 0 && <dl className="hero-meta">{meta.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>}
            {actions}
          </div>
        </div>
        {children}
      </div>
    </section>;
  }
  return <section className="page-hero page-hero--split">
    <div className="container page-hero__grid">
      <div className="page-hero__copy-col">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: crumb }]} />
        {kicker && <Kicker>{kicker}</Kicker>}
        <h1>{title}</h1>
        {copy && <p className="page-hero__copy">{copy}</p>}
        {actions && <div className="page-hero__actions">{actions}</div>}
        {meta.length > 0 && <dl className="hero-meta">{meta.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>}
      </div>
      {image && <figure className="page-hero__figure">
        <Media src={image} alt={imageAlt || ''} loading="eager" />
        <figcaption><span>{caption}</span><span className="page-hero__figure-mark">NIFES</span></figcaption>
      </figure>}
    </div>
    {children}
  </section>;
}

export function ArticleCard({ article, variant = 'default', index = 1 }) {
  const href = `/${article.slug}/`;
  if (variant === 'row') {
    return <article className="story-row">
      <span className="story-row__index">{String(index).padStart(2, '0')}</span>
      <a href={href} className="story-row__body">
        <div className="story-row__meta"><span>{article.category}</span><time>{article.date}</time></div>
        <h3>{article.title}</h3>
        <p>{article.excerpt}</p>
      </a>
      <a href={href} className="story-row__arrow" aria-label={`Read ${article.title}`}><Icon name="arrow" /></a>
    </article>;
  }
  return <article className={`story-card story-card--${variant}`}>
    <a href={href} className="story-card__media" aria-label={`Read ${article.title}`}>
      <Media src={article.image} alt="" />
      <span className="story-card__badge">{article.category}</span>
    </a>
    <div className="story-card__body">
      <div className="story-card__meta"><span>{article.category}</span><time>{article.date}</time></div>
      <h3><a href={href}>{article.title}</a></h3>
      <p>{article.excerpt}</p>
      <ArrowLink href={href}>Read story</ArrowLink>
    </div>
  </article>;
}

export function ProfileCard({ person, students = false, index = 1 }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [person.image]);
  const showFallback = failed || !person.image;
  return <article className="profile-card">
    <div className="profile-card__media">
      {showFallback
        ? <div className="profile-card__fallback" role="img" aria-label={`Initials ${person.initials} for ${person.name}`}>{person.initials}</div>
        : <img src={person.image} alt={`Portrait of ${person.name}`} loading="lazy" onError={() => setFailed(true)} />}
      <span className="profile-card__index">{String(index).padStart(2, '0')}</span>
    </div>
    <div className="profile-card__body">
      <p className="profile-card__role">{person.position}</p>
      <h3>{person.name}</h3>
      {students && <p className="profile-card__study">{person.course}<br />{person.school}<small>{person.level}</small></p>}
    </div>
  </article>;
}

export function CtaBand({ kicker = 'Take your next step', title, copy, primary, secondary, tone = 'magenta' }) {
  return <section className={`cta-band cta-band--${tone}`}>
    <div className="container cta-band__inner">
      <div className="cta-band__copy">
        <Kicker light>{kicker}</Kicker>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </div>
      <div className="cta-band__actions">
        {primary && <ButtonLink href={primary.href} variant="light">{primary.label}</ButtonLink>}
        {secondary && <ButtonLink href={secondary.href} variant="outlineLight">{secondary.label}</ButtonLink>}
      </div>
    </div>
    <span className="cta-band__word" aria-hidden="true">NIFES</span>
  </section>;
}

export function EmptyState({ children, onClear }) {
  return <div className="empty-state">
    <Icon name="search" size={28} />
    <p>{children}</p>
    {onClear && <button type="button" className="text-button" onClick={onClear}>Clear filters</button>}
  </div>;
}
