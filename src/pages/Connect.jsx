import React, { useState } from 'react';
import { brand, offices } from '../data';
import { ArrowLink, ButtonLink, CtaBand, Icon, Kicker, Media, Notice, PageHero, SectionHead, SocialLinks } from '../components/ui';

export function GetInvolvedPage() {
  const ways = [
    { number: '01', title: 'Pray', text: 'Pray for students, campus fellowships, staff and associates as they share the gospel and grow in Christ.', link: '/contact-us/', cta: 'Connect with NIFES' },
    { number: '02', title: 'Give', text: 'Support NIFES’ work through the official online giving channels linked on the giving page.', link: '/godly-investment/', cta: 'Explore giving' },
    { number: '03', title: 'Volunteer', text: 'The published NIFES page invites people to serve as full-time staff, Associate Training Secretaries or volunteers. Contact the national office for current opportunities.', link: '/contact-us/', cta: 'Ask about serving' },
    { number: '04', title: 'Stay connected', text: 'Graduates and associates can connect with NACF and find a local community through the published centre directory.', link: '/nacfnigeria/', cta: 'Explore NACF' },
  ];
  return <main id="main-content">
    <PageHero kicker="Get involved" title={<>There is a place for you<br /><em>in the work.</em></>} copy="NIFES is grateful for the associates, partners and friends who pray, give and serve alongside students." crumb="Connect / Get involved" image="/assets/photos/hero-joy.jpg" imageAlt="Students and leaders gathered in fellowship" actions={<ButtonLink href="/contact-us/">Talk with NIFES</ButtonLink>} />
    <section className="section involvement">
      <div className="container">
        <SectionHead kicker="Ways to take part" title={<>Partner with<br /><em>students.</em></>} copy="NIFES’ published invitation highlights prayer, giving and volunteering. NACF offers a fellowship pathway for graduates." />
        <div className="involvement__list">{ways.map((way) => <a href={way.link} className="way" key={way.number}>
          <span className="way__num">{way.number}</span>
          <h3>{way.title}</h3>
          <p>{way.text}</p>
          <span className="way__cta">{way.cta}<Icon name="arrow" size={16} /></span>
        </a>)}</div>
        <Notice>Opportunities, giving details and volunteer needs can change. Please contact the national office for current information.</Notice>
      </div>
    </section>
    <CtaBand tone="indigo" title={<>Have a question<br /><em>or a campus to reach?</em></>} copy="We can help you find the right NIFES contact." primary={{ href: '/contact-us/', label: 'Contact NIFES' }} secondary={{ href: '/godly-investment/', label: 'Give to NIFES' }} />
  </main>;
}

export function GivingPage() {
  return <main id="main-content">
    <PageHero kicker="Partner with NIFES" title={<>Give towards a future<br /><em>shaped by godly values.</em></>} copy="The NIFES giving page describes support for training, mission outreach, ministry resources and facilities." crumb="Connect / Giving" image="/assets/photos/prayer-crowd.jpg" imageAlt="A NIFES gathering in prayer" meta={[['Supports', 'Training · mission · resources'], ['Giving', 'Voluntary partnership'], ['Channels', 'Official online links']]} />
    <section className="section giving">
      <div className="container giving__grid">
        <div className="giving__copy">
          <Kicker>Why give</Kicker>
          <h2>Invest in students<br /><em>and their calling.</em></h2>
          <p className="lead">Support enables NIFES to organise training and development, mission outreach, discipleship resources and facilities for students. The official page describes giving as voluntary and as a partnership in the work.</p>
          <div className="giving__reasons"><span>Training &amp; development</span><span>Mission outreach</span><span>Discipleship resources</span><span>Facilities &amp; infrastructure</span></div>
        </div>
        <aside className="giving__panel">
          <Kicker>Official online channels</Kicker>
          <h3>Choose a verified giving destination.</h3>
          <p>These payment links were published on the NIFES giving page. Confirm the destination and current campaign before completing a transaction.</p>
          <a href="https://flutterwave.com/pay/s8slnlh8c26m" target="_blank" rel="noreferrer" className="giving__link"><span>One-time donation</span><Icon name="upRight" /></a>
          <a href="https://flutterwave.com/pay/g3osf4eyjspb" target="_blank" rel="noreferrer" className="giving__link"><span>Monthly donation</span><Icon name="upRight" /></a>
          <a href="https://conferencecentre.nifes.org.ng/donate/" target="_blank" rel="noreferrer" className="giving__link"><span>Conference Centre development</span><Icon name="upRight" /></a>
          <Notice>The bank account numbers on the old NIFES page are not reproduced here because their current validity requires confirmation from the national office.</Notice>
        </aside>
      </div>
    </section>
  </main>;
}

export function IFESPage() {
  return <main id="main-content">
    <PageHero kicker="Our international family" title={<>Part of a worldwide<br /><em>student witness.</em></>} copy="NIFES is affiliated with the International Fellowship of Evangelical Students (IFES), partnering with national movements to reach the student world for Christ." crumb="About / IFES" image="/assets/photos/gathering-outdoor.jpg" imageAlt="NIFES students gathered outdoors" meta={[['Affiliation', 'IFES'], ['Partnership', 'National movements worldwide'], ['Mission', 'Students living out the gospel']]} />
    <section className="section ifes">
      <div className="container ifes__grid">
        <div className="ifes__mark"><span>IFES</span><small>International Fellowship<br />of Evangelical Students</small><div className="ifes__cross" aria-hidden="true">✝</div></div>
        <div className="ifes__copy">
          <Kicker>NIFES and IFES</Kicker>
          <h2>Locally rooted.<br /><em>Globally connected.</em></h2>
          <p className="lead">NIFES’ official About page describes its affiliation with IFES and partnership with other national member movements worldwide in reaching students for Christ.</p>
          <p>IFES is a global movement of students sharing and living out the good news of Jesus Christ — locally, nationally and globally. The relationship is presented here as an affiliation and partnership, as stated by NIFES; no additional partner claims have been added.</p>
          <ButtonLink href={brand.social.ifes} external>Visit IFES</ButtonLink>
        </div>
      </div>
    </section>
    <section className="ifes-band">
      <div className="container">
        <Kicker light>Shared mission</Kicker>
        <h2>Students sharing and living out<br /><em>the good news of Jesus Christ.</em></h2>
        <p>Learn more about IFES’ global vision and its national movements.</p>
        <ButtonLink href={brand.social.ifes} variant="light" external>Explore IFES worldwide</ButtonLink>
      </div>
    </section>
  </main>;
}

export function ContactPage() {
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
  return <main id="main-content">
    <PageHero variant="minimal" kicker="Contact NIFES" title={<>We’d be glad<br /><em>to hear from you.</em></>} copy="Reach the national office for general enquiries, local fellowship connections, event information and NACF contacts." crumb="Connect / Contact" meta={[['Email', brand.email], ['Phone', brand.phone], ['Offices', 'Abuja · Jos']]} />
    <section className="section contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <Kicker>Connect with us</Kicker>
          <h2>Let’s start<br /><em>a conversation.</em></h2>
          <p>Use the form to prepare an email to the national office, or contact NIFES directly using the details below.</p>
          <a className="contact__method" href={`mailto:${brand.email}`}><span><Icon name="mail" size={19} /></span><div><small>Email</small><strong>{brand.email}</strong></div><Icon name="upRight" size={16} /></a>
          <a className="contact__method" href="tel:+2348162852239"><span><Icon name="phone" size={19} /></span><div><small>Phone</small><strong>{brand.phone}</strong></div><Icon name="upRight" size={16} /></a>
          <div className="contact__socials"><h3>Follow NIFES</h3><SocialLinks /></div>
          <div className="contact__offices"><h3>National offices</h3>{offices.map((office) => <article key={office.name}><span><Icon name="pin" size={16} /></span><div><strong>{office.name}</strong><p>{office.address}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`} target="_blank" rel="noreferrer">Open map search <Icon name="upRight" size={13} /></a></div></article>)}</div>
          <Notice>The original About page lists Abuja and Jos offices, while the Contact page lists Jos only. Both addresses are shown here as published; please confirm current office arrangements before visiting.</Notice>
        </div>
        <div className="contact__form-panel">
          <div className="contact__form-head"><span>01 / Contact form</span><p>Fields marked <b>*</b> are required.</p></div>
          <form onSubmit={handleSubmit}>
            <label><span>First name <b>*</b></span><input name="firstName" type="text" required autoComplete="given-name" placeholder="Your name" /></label>
            <label><span>Email address <b>*</b></span><input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
            <label><span>Phone number <em>(optional)</em></span><input name="phone" type="tel" autoComplete="tel" placeholder="+234 …" /></label>
            <label><span>Message <b>*</b></span><textarea name="message" required maxLength="500" rows="5" placeholder="How can we help?" onChange={(event) => setCount(event.target.value.length)} /></label>
            <div className="contact__form-foot"><span>{count} / 500</span><button type="submit" className="btn btn--primary"><span>Prepare email</span><Icon name="arrow" size={16} /></button></div>
            <p className="contact__privacy">This static website does not store or transmit your message. Your email application opens with a draft addressed to NIFES.</p>
            {message && <p className="contact__feedback" role="status"><Icon name="check" size={16} />{message}</p>}
          </form>
        </div>
      </div>
    </section>
  </main>;
}

export function AppPage() {
  return <main id="main-content">
    <PageHero kicker="Stay connected" title={<>NIFES in your<br /><em>daily rhythm.</em></>} copy="The original app page describes access to devotional and prayer items, community connection and uplifting content. The listing says the app is for Android." crumb="Resources / NIFES App" image="/assets/photos/student-portrait.jpg" imageAlt="A NIFES student smiling" meta={[['Platform', 'Android (as listed)'], ['Focus', 'Devotionals · prayer'], ['Access', 'Ask the national office']]} />
    <section className="section app">
      <div className="container app__grid">
        <div className="app__copy"><Kicker>NIFES app</Kicker><h2>Daily resources for a<br /><em>connected fellowship.</em></h2><p>The public page lists daily devotionals and prayer items, community connection and uplifting content. It does not provide a current, verifiable Play Store URL; the direct transfer link may expire.</p><ul className="check-list"><li><Icon name="check" size={16} />Devotional and prayer resources</li><li><Icon name="check" size={16} />Ministry updates and community connection</li><li><Icon name="check" size={16} />Uplifting content for the NIFES family</li></ul><ButtonLink href="/contact-us/">Ask about app access</ButtonLink></div>
        <div className="app__visual"><div className="app__device"><div className="app__device-top" /><img src="/assets/brand/nifes-logo.png" alt="NIFES logo" /><span className="app__wordmark">Stay rooted.<br /><em>Stay connected.</em></span><small>Devotionals · Prayer<br />Ministry updates</small></div></div>
      </div>
      <div className="container"><Notice>Download links are managed by the NIFES Media &amp; IT team. Contact the national office for the current verified app link.</Notice></div>
    </section>
  </main>;
}

export function FybFormPage() {
  return <main id="main-content">
    <PageHero kicker="Final Year Brethren" title={<>A next step for<br /><em>final-year students.</em></>} copy="Final Year Brethren helps students prepare for the transition from campus to alumni life, with guidance and connection from the national office." crumb="Connect / FYB form" image="/assets/photos/students-group.jpg" imageAlt="NIFES students standing together" meta={[['Network', 'Final Year Brethren'], ['Form', 'Request from the office'], ['Transition', 'Campus to alumni']]} />
    <section className="section fyb">
      <div className="container fyb__grid">
        <div className="fyb__mark">FYB<span>NETWORK</span></div>
        <div><Kicker>Final Year Brethren</Kicker><h2>Stay connected as you prepare for life after campus.</h2><p>Final Year Brethren is a network for students approaching graduation, helping them think through the transition from campus fellowship to life, work and service beyond university.</p><p>The current form, eligibility details and meeting arrangements are available from the national office.</p><ButtonLink href="/contact-us/">Request the current form</ButtonLink></div>
      </div>
    </section>
  </main>;
}

export function PrivacyPage() {
  const sections = [
    ['Information collected', 'The published policy lists name, email address, area of location (city, state and country) and phone number as information that may be collected.'],
    ['How information is used', 'The policy says information may be used to provide access to the app and website, send newsletters and updates, process online payments and improve services and user experience.'],
    ['Protection and retention', 'The published text states that secure servers, encryption, secure payment gateways and restricted access are used. It also describes retaining account information while an account is active and recurring-payment information for five years. These statements require a current privacy and security review before production use.'],
    ['Sharing and user rights', 'The policy says information is not shared with third parties except service providers, legal obligations or safety-related circumstances. It lists rights to access, correct, delete, object to or restrict processing, and data portability.'],
    ['Contact', 'For questions about privacy, the published page directs users to info@nifes.org.ng.'],
  ];
  return <main id="main-content">
    <PageHero variant="minimal" kicker="Privacy" title={<>Privacy<br /><em>policy.</em></>} copy="The privacy information published by NIFES for its website and app, presented in a clear and accessible format." crumb="Legal / Privacy" meta={[['Applies to', 'Website & app'], ['Contact', brand.email], ['Policy', 'Published by NIFES']]} />
    <section className="section legal">
      <div className="container legal__grid">
        <aside className="legal__aside"><p className="kicker">On this page</p>{sections.map(([heading], index) => <a href={`#legal-${index}`} key={heading}>{String(index + 1).padStart(2, '0')} &nbsp; {heading}</a>)}</aside>
        <div className="legal__copy">
          <Notice>This website does not collect or store form submissions. The published policy describes how NIFES handles information across its website and app.</Notice>
          <p>NIFES (the Nigeria Fellowship of Evangelical Students) states that it is committed to protecting privacy and securing personal information when people use its app and website.</p>
          {sections.map(([heading, text], index) => <section id={`legal-${index}`} key={heading}><h2>{String(index + 1).padStart(2, '0')} · {heading}</h2><p>{text}</p></section>)}
          <p>For privacy questions, contact <a href="mailto:info@nifes.org.ng">info@nifes.org.ng</a>.</p>
        </div>
      </div>
    </section>
  </main>;
}

export function TermsPage() {
  const terms = [
    ['Purpose', 'The app is described as a platform for daily devotionals and spiritual resources, ministry updates, opportunities to get involved, user interaction and voluntary donations.'],
    ['Audience', 'The published terms name students in secondary and tertiary institutions, NIFES associates and alumni, staff and missionaries, and members of the Christian public.'],
    ['User guidelines', 'The source asks users to engage respectfully, avoid hate speech and harassment, share ministry materials without misrepresenting them, avoid political campaigning and reflect NIFES values.'],
    ['Data and privacy', 'The terms state that the app may collect user information for ministry-related purposes and refer to the Nigeria Data Protection Regulation. See the Privacy Policy for the separate published description.'],
    ['Donations and limitations', 'The source describes giving as voluntary and says the app is not a substitute for personal Bible study, church fellowship or pastoral care.'],
    ['Support and agreement', 'The source directs app users to the NIFES Media & IT team for technical support and says use of the app constitutes agreement to the terms.'],
  ];
  return <main id="main-content">
    <PageHero variant="minimal" kicker="Terms" title={<>Terms of<br /><em>reference.</em></>} copy="The terms published by NIFES for the NIFES App, presented in a clear and accessible format." crumb="Legal / Terms of Reference" meta={[['Applies to', 'NIFES App'], ['Sections', `${terms.length}`], ['Policy', 'Published by NIFES']]} />
    <section className="section legal">
      <div className="container legal__grid">
        <aside className="legal__aside"><p className="kicker">On this page</p>{terms.map(([heading], index) => <a href={`#terms-${index}`} key={heading}>{String(index + 1).padStart(2, '0')} &nbsp; {heading}</a>)}</aside>
        <div className="legal__copy">
          <Notice>These terms were published by NIFES for the NIFES App. Contact the national office for questions about their current application.</Notice>
          <p>The NIFES App is described as a digital platform developed by the Nigeria Fellowship of Evangelical Students to strengthen fellowship, discipleship and ministry engagement.</p>
          {terms.map(([heading, text], index) => <section id={`terms-${index}`} key={heading}><h2>{String(index + 1).padStart(2, '0')} · {heading}</h2><p>{text}</p></section>)}
        </div>
      </div>
    </section>
  </main>;
}

export function CommunityPage() {
  return <main id="main-content">
    <PageHero kicker="Community" title={<>A fellowship that<br /><em>continues.</em></>} copy="NIFES is a community for a season and a fellowship for life. Stay connected through local gatherings, NACF centres and the national network." crumb="Connect / Community" image="/assets/photos/students-group.jpg" imageAlt="NIFES students standing together" meta={[['Network', 'NACF'], ['Connection', 'Local fellowships'], ['Enquiries', brand.email]]} />
    <section className="section community">
      <div className="container community__grid">
        <div><Kicker>Life after campus</Kicker><h2>Rooted here.<br /><em>Growing everywhere.</em></h2><p>Campus fellowship shapes a lifetime of faith, service and friendship. NIFES graduates carry that foundation into churches, workplaces and communities across Nigeria and around the world.</p><p>The NIFES Associates Community Fellowship connects alumni for prayer, encouragement and shared mission. Find a centre near you or ask the national office to help you make a local connection.</p><div className="community__actions"><ButtonLink href="/nacfnigeria/">Explore NACF</ButtonLink><ArrowLink href="/contact-us/">Talk with NIFES</ArrowLink></div></div>
        <div className="community__card"><span>STAY CONNECTED</span><p>Fellowship is built through shared life, prayer and service.</p><ArrowLink href="/nacfnigeria/">Find a NACF centre</ArrowLink></div>
      </div>
    </section>
  </main>;
}

export function PageNotFound() {
  return <main id="main-content">
    <section className="not-found">
      <div className="container not-found__inner">
        <span className="not-found__code">404</span>
        <Kicker>Page not found</Kicker>
        <h1>This page has<br /><em>moved.</em></h1>
        <p>Try the main NIFES pages or return to the homepage.</p>
        <div><ButtonLink href="/">Go to homepage</ButtonLink><ArrowLink href="/blog/">Read NIFES stories</ArrowLink></div>
      </div>
    </section>
  </main>;
}
