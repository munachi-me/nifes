import React, { useEffect, useMemo, useState } from 'react';
import { articles, events, mediaTracks, testimonials } from '../data';
import { ArrowLink, ArticleCard, ButtonLink, CtaBand, EmptyState, Icon, Kicker, Media, Notice, PageHero, SectionHead } from '../components/ui';

const galleryItems = [
  { image: '/assets/photos/hero-joy.jpg', alt: 'Students worshipping together during a NIFES national gathering', caption: 'In prayer and worship', note: 'Official NIFES photograph' },
  { image: '/assets/photos/worship-close.jpg', alt: 'A student worshipping with hands raised', caption: 'A moment of worship', note: 'NDPC · Scripture, Prayer & Engagement 2023' },
  { image: '/assets/photos/prayer-crowd.jpg', alt: 'Students gathered in prayer at a NIFES conference', caption: 'Together in prayer', note: 'NDPC · Scripture, Prayer & Engagement 2023' },
  { image: '/assets/photos/gathering-outdoor.jpg', alt: 'NIFES students gathered under a tree outdoors', caption: 'Campus fellowship', note: 'Official NIFES photograph' },
  { image: '/assets/photos/students-group.jpg', alt: 'A group of NIFES students standing together', caption: 'A shared life', note: 'Official NIFES photograph' },
  { image: '/assets/photos/student-portrait.jpg', alt: 'A smiling NIFES student at a gathering', caption: 'Joy on campus', note: 'Official NIFES photograph' },
];

export function BlogPage({ defaultCategory = 'All stories' }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(defaultCategory);
  const [limit, setLimit] = useState(9);
  const categories = ['All stories', 'Blog', 'Uncategorized'];
  const filtered = useMemo(() => articles.filter((article) => {
    const matchesText = `${article.title} ${article.excerpt} ${article.author}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'All stories' || article.category === category;
    return matchesText && matchesCategory;
  }), [query, category]);
  const visible = filtered.slice(0, limit);
  const featured = filtered[0];
  const rest = visible.slice(1);
  const clear = () => { setQuery(''); setCategory('All stories'); setLimit(9); };
  return <main id="main-content">
    <PageHero kicker="News & stories" title={<>Words for<br /><em>the journey.</em></>} copy="Biblical reflections, student-centred resources and stories from the NIFES archive." crumb="Resources / News" image="/assets/photos/student-portrait.jpg" imageAlt="A NIFES student smiling at a gathering" meta={[['Articles', `${articles.length}`], ['Archive', '2023 — 2025'], ['Categories', 'Blog · Uncategorized']]} />

    <section className="section blog">
      <div className="container">
        <div className="blog__tools">
          <div><Kicker>The reading room</Kicker><h2>Stories &amp; reflections</h2></div>
          <label className="search-field"><Icon name="search" size={17} /><span className="sr-only">Search articles</span><input type="search" placeholder="Search by title or topic" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(9); }} /></label>
        </div>
        <div className="filter-tabs" role="group" aria-label="Filter articles by category">
          {categories.map((item) => <button type="button" key={item} className={category === item ? 'is-active' : ''} aria-pressed={category === item} onClick={() => { setCategory(item); setLimit(9); }}>{item}<span>{item === 'All stories' ? articles.length : articles.filter((article) => article.category === item).length}</span></button>)}
        </div>

        {filtered.length ? <>
          {featured && <div className="blog__feature"><ArticleCard article={featured} variant="feature" /></div>}
          {rest.length > 0 && <div className="blog__grid">{rest.map((article) => <ArticleCard article={article} key={article.slug} />)}</div>}
          <div className="blog__foot">
            <span>{visible.length} of {filtered.length} stories shown</span>
            {visible.length < filtered.length && <button type="button" className="btn btn--outline" onClick={() => setLimit(limit + 6)}><span>Load more stories</span><Icon name="arrow" size={16} /></button>}
          </div>
        </> : <EmptyState onClear={clear}>No articles match your search.</EmptyState>}
        <p className="archive-note">This archive preserves the published article titles, dates and author attributions available on the original NIFES site. Editorial notes identify source content that needs review.</p>
      </div>
    </section>
  </main>;
}

export function ArticlePage({ article }) {
  const [shareLabel, setShareLabel] = useState('Share');
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(100, (window.scrollY / height) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: article.title, url });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(url); setShareLabel('Link copied'); setTimeout(() => setShareLabel('Share'), 2200); }
      else setShareLabel('Copy the page URL');
    } catch { setShareLabel('Share cancelled'); setTimeout(() => setShareLabel('Share'), 1800); }
  };
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 3);
  return <main id="main-content" className="article-page">
    <div className="reading-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
    <section className="article-head">
      <div className="container">
        <div className="article-head__crumb"><a href="/">Home</a><span>/</span><a href="/blog/">News &amp; stories</a><span>/</span><span>Article</span></div>
        <div className="article-head__grid">
          <div>
            <Kicker>{article.category} · NIFES archive</Kicker>
            <h1>{article.title}</h1>
            <p className="article-head__dek">{article.excerpt}</p>
            <div className="article-head__byline"><span>Original author: {article.author}</span><span>{article.date}</span></div>
          </div>
          <button type="button" className="share-button" onClick={share}><Icon name="upRight" size={16} />{shareLabel}</button>
        </div>
      </div>
    </section>

    <figure className="article-cover container"><Media src={article.image} alt="" loading="eager" /><figcaption>From the NIFES reading archive</figcaption></figure>

    <section className="article-reading container">
      <article className="reading-column">
        {article.sections.map((section, index) => <section id={`article-section-${index}`} key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}
        <div className="article-ending"><span>—</span><p>Continue exploring NIFES reflections and stories.</p><ArrowLink href="/blog/">Back to all stories</ArrowLink></div>
        <div className="article-source"><p>Original published page</p><a href={article.sourceUrl} target="_blank" rel="noreferrer">View the NIFES archive page <Icon name="upRight" size={15} /></a></div>
      </article>
      <aside className="reading-aside">
        <p className="kicker">On this page</p>
        {article.sections.map((section, index) => <a href={`#article-section-${index}`} key={section.heading}>{String(index + 1).padStart(2, '0')} &nbsp; {section.heading}</a>)}
        <div className="reading-aside__cta"><p>Looking for more resources?</p><ArrowLink href="/life-playlist/">Visit the Life Playlist</ArrowLink></div>
      </aside>
    </section>

    <section className="related-section">
      <div className="container">
        <SectionHead kicker="Keep reading" title="More from NIFES." action={<ArrowLink href="/blog/">Browse all stories</ArrowLink>} />
        <div className="blog__grid">{related.map((item) => <ArticleCard article={item} key={item.slug} />)}</div>
      </div>
    </section>
  </main>;
}

export function StoriesPage() {
  return <main id="main-content">
    <PageHero kicker="Student stories" title={<>Lives shaped<br /><em>through fellowship.</em></>} copy="Students and graduates share how NIFES has helped them grow in faith, service and leadership." crumb="Resources / Stories" image="/assets/photos/worship-close.jpg" imageAlt="A NIFES student in worship" meta={[['Voices', '7 published stories'], ['From', 'Across Nigeria'], ['Theme', 'Faith · Service · Leadership']]} />
    <section className="section stories">
      <div className="container">
        <SectionHead kicker="Voices from the movement" title="Stories of growth and service." copy="These excerpts come from testimonials published on the NIFES homepage. Names and contexts are presented as listed there." />
        <div className="stories__grid">
          {testimonials.map((item, index) => <blockquote className={`story-quote ${index === 0 ? 'story-quote--feature' : ''}`} key={item.name}>
            <span className="story-quote__index">{String(index + 1).padStart(2, '0')}</span>
            <p>{item.quote}</p>
            <footer><strong>{item.name}</strong><span>{item.context}</span></footer>
          </blockquote>)}
        </div>
      </div>
    </section>
  </main>;
}


export function EventsPage() {
  const upcoming = events.filter((event) => event.date === null);
  const past = events.filter((event) => event.date !== null);
  return <main id="main-content">
    <PageHero kicker="Events & conferences" title={<>Gathering to learn,<br /><em>pray and serve.</em></>} copy="Explore NIFES conferences and gatherings. Current dates are shown only when they are published by NIFES." crumb="Resources / Events" image="/assets/photos/worship-wide.jpg" imageAlt="Students worshipping at a NIFES conference" meta={[['Upcoming', '1 listed'], ['Archive', `${past.length} gatherings`], ['Notice', 'Confirm with the national office']]} />
    <section className="section events">
      <div className="container">
        <SectionHead kicker="Current information" title="Upcoming gatherings" copy="The National Delegates Prayer Conference is the flagship national gathering. Dates, venue and registration details are published when confirmed by the national office." />
        <div className="events__upcoming">{upcoming.map((event) => <a href={event.href} className="upcoming" key={event.slug}>
          <div className="upcoming__copy"><span className="status"><i />{event.status}</span><h2>{event.title}</h2><p>{event.description}</p><span className="upcoming__link">View event information <Icon name="arrow" size={16} /></span></div>
          <div className="upcoming__media"><Media src={event.image} alt={event.alt} /><span>NDPC</span></div>
        </a>)}</div>

        <div className="events__archive-head"><div><Kicker>Event archive</Kicker><h2>Past gatherings</h2></div><p>Selected events and years explicitly named in NIFES’ published event and media pages.</p></div>
        <div className="events__grid">{past.map((event) => <a href={event.href} className="past-event" key={event.slug}>
          <div className="past-event__media"><Media src={event.image} alt={event.alt} /><span>{event.date}</span></div>
          <div className="past-event__copy"><span>{event.status}</span><h3>{event.title}</h3><p>{event.description}</p><Icon name="arrow" size={17} /></div>
        </a>)}</div>
        <Notice>Conference dates, venues and registration details change. Please check with the NIFES national office for the current official notice.</Notice>
      </div>
    </section>
  </main>;
}

export function EventDetailPage({ event }) {
  return <main id="main-content">
    <PageHero variant="full" kicker={event.status} title={event.title} copy={event.description} crumb="Events / Details" image={event.image} imageAlt={event.alt} actions={<ButtonLink href="/contact-us/" variant="light">Ask the national office</ButtonLink>} />
    <section className="section event-detail">
      <div className="container event-detail__grid">
        <div className="event-detail__main">
          <Kicker>Event information</Kicker>
          <h2>{event.date ? 'A gathering from the NIFES archive.' : 'Current details are not yet published.'}</h2>
          <p>{event.description}</p>
          {event.date && <dl className="event-facts"><div><dt>Date</dt><dd>{event.date}</dd></div>{event.venue && <div><dt>Venue</dt><dd>{event.venue}</dd></div>}</dl>}
          {!event.date && <Notice>The next NDPC date, venue and registration details will be published here when confirmed by the national office. Contact NIFES for current arrangements.</Notice>}
          <div className="event-detail__actions"><ButtonLink href="/contact-us/">Contact NIFES</ButtonLink><ArrowLink href="/upcoming-events/">Back to events</ArrowLink></div>
        </div>
        <aside className="event-detail__aside"><Media src={event.image} alt={event.alt} /><p>Official NIFES event archive</p><span>{event.status}</span></aside>
      </div>
    </section>
  </main>;
}

export function GalleryPage() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (active === null) return undefined;
    document.body.classList.add('nav-is-open');
    const onKey = (event) => { if (event.key === 'Escape') setActive(null); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.classList.remove('nav-is-open'); document.removeEventListener('keydown', onKey); };
  }, [active]);
  return <main id="main-content">
    <PageHero kicker="NIFES in pictures" title={<>A life of fellowship,<br /><em>in frames.</em></>} copy="Moments of prayer, learning, leadership and community from the NIFES image archive." crumb="Resources / Gallery" image="/assets/photos/hero-joy.jpg" imageAlt="NIFES students worshipping together" meta={[['Photographs', `${galleryItems.length}`], ['Archive', 'National gatherings'], ['Source', 'Official NIFES images']]} />
    <section className="section gallery">
      <div className="container">
        <SectionHead kicker="From the archive" title={<>Campus life. National gatherings.<br /><em>Shared faith.</em></>} copy="The original gallery names National Missions Conference 2022, Open Day (Jos, 2021 and 2022), Associates Connect and national visits." />
        <div className="gallery__grid">{galleryItems.map((item, index) => <button type="button" className={`gallery-item gallery-item--${index + 1}`} key={item.image} onClick={() => setActive(index)} aria-label={`View larger image: ${item.caption}`}>
          <Media src={item.image} alt={item.alt} />
          <span className="gallery-item__caption"><small>{item.note}</small><strong>{item.caption}</strong></span>
        </button>)}</div>
        <div className="gallery__links"><ArrowLink href="https://nifes.org.ng/event-visitation-gallery/" external>Open the complete original gallery</ArrowLink><ArrowLink href="/upcoming-events/">Explore events &amp; conferences</ArrowLink></div>
      </div>
    </section>
    {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={galleryItems[active].caption}>
      <button type="button" className="lightbox__backdrop" aria-label="Close image" onClick={() => setActive(null)} />
      <div className="lightbox__body">
        <button type="button" className="lightbox__close" onClick={() => setActive(null)} aria-label="Close image"><Icon name="close" size={24} /></button>
        <img src={galleryItems[active].image} alt={galleryItems[active].alt} />
        <div className="lightbox__caption"><strong>{galleryItems[active].caption}</strong><span>{galleryItems[active].note}</span></div>
        <div className="lightbox__nav">
          <button type="button" onClick={() => setActive((active - 1 + galleryItems.length) % galleryItems.length)} aria-label="Previous image"><Icon name="arrowLeft" /></button>
          <span>{String(active + 1).padStart(2, '0')} / {String(galleryItems.length).padStart(2, '0')}</span>
          <button type="button" onClick={() => setActive((active + 1) % galleryItems.length)} aria-label="Next image"><Icon name="arrow" /></button>
        </div>
      </div>
    </div>}
  </main>;
}

export function LifePlaylistPage() {
  const groups = [...new Set(mediaTracks.map((track) => track.group))];
  return <main id="main-content">
    <PageHero kicker="NIFES audio archive" title={<>Listen, learn<br /><em>and reflect.</em></>} copy="Selected conference messages from the NIFES Life Playlist, with links to the original audio archive." crumb="Resources / Life Playlist" image="/assets/photos/preacher-bw.jpg" imageAlt="A speaker at a NIFES national conference" meta={[['Recordings', `${mediaTracks.length}`], ['Groups', `${groups.length}`], ['Archive', 'NMC · NDPC']]} />
    <section className="section playlist">
      <div className="container">
        <SectionHead kicker="Messages &amp; resources" title="National meetings archive." copy="These selected conference recordings link to the NIFES updates media library. The original Life Playlist also includes daily Anchor devotional audio from 2023 and video-message playlists." />
        <div className="playlist__groups">{groups.map((group) => <section className="playlist-group" key={group}>
          <div className="playlist-group__head"><span><Icon name="play" size={18} /></span><h3>{group}</h3><small>{mediaTracks.filter((track) => track.group === group).length} recording{mediaTracks.filter((track) => track.group === group).length > 1 ? 's' : ''}</small></div>
          <div className="playlist__tracks">{mediaTracks.filter((track) => track.group === group).map((track, index) => <article className="track" key={track.file}>
            <span className="track__num">{String(index + 1).padStart(2, '0')}</span>
            <div className="track__copy"><h4>{track.title}</h4><p>{track.speaker}</p></div>
            <audio controls preload="none" aria-label={`Play ${track.title} by ${track.speaker}`}><source src={track.file} /></audio>
            <a href={track.file} download className="track__download" aria-label={`Download ${track.title}`}><Icon name="download" size={17} /></a>
          </article>)}</div>
        </section>)}</div>
        <div className="playlist__archive">
          <div><Kicker light>Full official archive</Kicker><h3>Anchor Devotional &amp; video messages</h3><p>The archive includes dated devotional recordings from January to December 2023. For the complete listing and current media links, contact the national office.</p></div>
          <div className="playlist__links">
            <a href="https://nifes.org.ng/life-playlist/" target="_blank" rel="noreferrer">Open the complete Life Playlist <Icon name="upRight" size={15} /></a>
            <a href="https://www.youtube.com/playlist?list=PLLD2sc8W8g0PzQ4b6mP-RmNyLg-Bf3aH8" target="_blank" rel="noreferrer">Video messages playlist 1 <Icon name="upRight" size={15} /></a>
            <a href="https://www.youtube.com/playlist?list=PLLD2sc8W8g0Obw7n-c1RiHBwnUt4kuM7i" target="_blank" rel="noreferrer">Video messages playlist 2 <Icon name="upRight" size={15} /></a>
            <a href="https://www.youtube.com/playlist?list=PLLD2sc8W8g0Ot1CH9dQSW2AX4XNqv38lB" target="_blank" rel="noreferrer">Video messages playlist 3 <Icon name="upRight" size={15} /></a>
          </div>
        </div>
        <Notice>Original audio links are served from the NIFES updates media library. File availability depends on the source host.</Notice>
      </div>
    </section>
  </main>;
}

export function NationalLinksPage() {
  return <main id="main-content">
    <PageHero variant="minimal" kicker="National resources" title={<>Equipped for<br /><em>good works.</em></>} copy="Explore NIFES national links and publications, including the 2025 special edition listed on the official site." crumb="Resources / National Links" meta={[['Publication', 'National Links'], ['Edition', '2025 special'], ['Format', 'PDF']]} />
    <section className="section publication">
      <div className="container publication__grid">
        <div className="publication__cover"><span>NIFES<br />PUBLICATION</span><strong>Equipped<br /><em>for Good Works</em></strong><small>National Links · 2025 special</small><div className="publication__cross" aria-hidden="true">✝</div></div>
        <div className="publication__copy"><Kicker>National Links</Kicker><h2>Equipped for<br /><em>Good Works.</em></h2><p className="lead">The official National Links page features a 2025 special edition. The source embeds a PDF hosted in the NIFES media library.</p><p>National Links is part of the Fellowship’s commitment to sound Christian literature, teaching and the formation of students for faithful service.</p><ButtonLink href="https://nifes.org.ng/wp-content/uploads/2026/01/NL-Special-2025.pdf" external>Open the publication</ButtonLink><p className="publication__note">The PDF will open from the official NIFES website. If the link is unavailable, please contact the national office.</p></div>
      </div>
    </section>
  </main>;
}
