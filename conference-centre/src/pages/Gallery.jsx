import React, { useMemo, useState } from 'react';
import { gallery, galleryCategories } from '../data';
import { ArrowLink, ButtonLink, CtaBand, Kicker, Lightbox, PageHero, Photo } from '../components/ui';

export default function GalleryPage() {
  const [category, setCategory] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const items = useMemo(() => category === 'All' ? gallery : gallery.filter((item) => item.category === category), [category]);
  return <main id="main-content">
    <PageHero
      variant="minimal"
      crumb="Gallery"
      kicker="Gallery"
      title={<>The Centre, <em>in view.</em></>}
      copy="Official masterplan renders, architectural visuals and construction progress photographs from the NIFES Conference Centre project."
      meta={[['Images', String(gallery.length)], ['Categories', 'Renders · Construction · People'], ['Location', 'Kwali, Abuja']]}
      actions={<ButtonLink href="/project/" variant="outline">Read the project update</ButtonLink>}
    />

    <section className="section gallery-page">
      <div className="container">
        <div className="gallery-filter" role="group" aria-label="Filter gallery by category">
          {galleryCategories.map((item) => {
            const count = item === 'All' ? gallery.length : gallery.filter((photo) => photo.category === item).length;
            return <button type="button" key={item} className={category === item ? 'is-active' : ''} aria-pressed={category === item} onClick={() => { setCategory(item); setLightbox(null); }}>
              {item}<span>{String(count).padStart(2, '0')}</span>
            </button>;
          })}
        </div>
        <p className="gallery-page__count" aria-live="polite">Showing {items.length} {items.length === 1 ? 'image' : 'images'} in {category.toLowerCase()}.</p>
        <div className={`gallery-grid ${category === 'All' ? 'gallery-grid--all' : 'gallery-grid--filtered'}`}>
          {items.map((item, index) => <button type="button" key={item.id} className="gallery-tile" onClick={() => setLightbox(index)} aria-label={`Open image ${index + 1}: ${item.caption}`}>
            <Photo image={item} sizes={index % 9 === 0 ? '(max-width: 700px) 100vw, 66vw' : '(max-width: 700px) 100vw, 33vw'} />
            <span className="gallery-tile__index">{String(index + 1).padStart(2, '0')}</span>
            <span className="gallery-tile__caption">{item.caption}</span>
          </button>)}
        </div>
      </div>
      <Lightbox items={items} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </section>

    <section className="section gallery-note">
      <div className="container gallery-note__inner">
        <div><Kicker>About the images</Kicker><h2>Original project <em>visuals.</em></h2></div>
        <div><p>All images on this page are the original photographs and renders published on the official NIFES Conference Centre website. They are presented here without replacing the source material with stock photography.</p><ArrowLink href="/videos/">Watch the project films</ArrowLink></div>
      </div>
    </section>

    <CtaBand
      kicker="From vision to completion"
      title={<>Be part of <em>the build.</em></>}
      copy="The Conference Centre is a shared project. Give towards its completion or contact the team to learn more."
      primary={{ href: '/donate/', label: 'Give to the project' }}
      secondary={{ href: '/contact/', label: 'Contact the team' }}
    />
  </main>;
}
