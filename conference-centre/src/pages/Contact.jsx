import React from 'react';
import { brand, team } from '../data';
import { ArrowLink, ButtonLink, CtaBand, Icon, Kicker, Notice, PageHero, Photo } from '../components/ui';

export default function ContactPage() {
  return <main id="main-content">
    <PageHero
      variant="minimal"
      crumb="Contact"
      kicker="Contact"
      title={<>Talk to the <em>project team.</em></>}
      copy="For enquiries about the Conference Centre project, partnership, giving or the Kwali site, contact the NCCD desk."
      meta={[['Project office', 'Jos, Plateau State'], ['Centre site', 'Kwali, Abuja'], ['Email', brand.email]]}
      actions={<ButtonLink href={`mailto:${brand.email}?subject=NIFES%20Conference%20Centre%20enquiry`} variant="primary" external>Email the team</ButtonLink>}
    />

    <section className="section contact-page">
      <div className="container contact-page__grid">
        <div className="contact-page__details">
          <Kicker>Project office</Kicker>
          <h2>NIFES national office</h2>
          <address>{brand.office}</address>
          <div className="contact-page__links">
            <a href={`tel:${brand.phoneHref}`}><Icon name="phone" size={18} /><span><small>Phone</small>{brand.phone}</span></a>
            <a href={`mailto:${brand.email}`}><Icon name="mail" size={18} /><span><small>Email</small>{brand.email}</span></a>
            <a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer"><Icon name="map" size={18} /><span><small>Conference Centre site</small>Kwali, Abuja</span><Icon name="upRight" size={14} /></a>
          </div>
          <div className="contact-page__person">
            <Photo image={team.image} sizes="120px" />
            <div><span>NCCD Desk Officer</span><strong>{team.name}</strong><a href={`mailto:${brand.email}`}>Contact {team.name.split(' ')[0]} <Icon name="arrow" size={14} /></a></div>
          </div>
        </div>
        <div className="contact-page__map">
          <iframe src={brand.mapEmbed} title="Map showing the NIFES Conference Centre at Kwali, Abuja" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
          <div className="contact-page__map-foot"><span><Icon name="pin" size={14} />NIFES Conference Centre, Kwali, Abuja</span><a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <Icon name="upRight" size={13} /></a></div>
        </div>
      </div>
    </section>

    <section className="section contact-note">
      <div className="container contact-note__inner">
        <div><Kicker>Before you travel</Kicker><h2>The Centre is <em>under development.</em></h2></div>
        <div>
          <Notice title="Enquiries, not online bookings">The official Conference Centre website does not publish an online booking service. The Centre is being developed at Kwali, Abuja. Please contact the project team directly for current project, partnership, giving or facility enquiries.</Notice>
          <div className="contact-note__actions"><ButtonLink href={`mailto:${brand.email}?subject=NIFES%20Conference%20Centre%20enquiry`} variant="primary" external>Email the project team</ButtonLink><ArrowLink href={`tel:${brand.phoneHref}`}>Call {brand.phone}</ArrowLink></div>
        </div>
      </div>
    </section>

    <CtaBand
      kicker="Support the work"
      title={<>Help us complete <em>the Centre.</em></>}
      copy="Give towards the total completion of the NIFES Conference Centre project at Kwali, Abuja."
      primary={{ href: '/donate/', label: 'Give to the project' }}
      secondary={{ href: '/project/', label: 'See the progress' }}
    />
  </main>;
}
