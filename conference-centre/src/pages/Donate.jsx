import React, { useEffect, useState } from 'react';
import { brand, donation, gallery, project } from '../data';
import { ArrowLink, ButtonLink, CtaBand, Icon, Kicker, PageHero, Photo, SectionHead } from '../components/ui';

const construction = gallery.filter((item) => item.category === 'Construction progress');

export default function DonatePage() {
  const [tab, setTab] = useState('online');
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const applyHash = () => {
      if (window.location.hash === '#bank') setTab('bank');
      if (window.location.hash === '#online') setTab('online');
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);
  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(timer);
  }, [copied]);
  const changeTab = (next) => {
    setTab(next);
    window.history.replaceState(null, '', `#${next}`);
  };
  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(donation.bank.accountNumber);
      setCopied(true);
      return;
    } catch {
      const field = document.createElement('textarea');
      field.value = donation.bank.accountNumber;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try { document.execCommand('copy'); setCopied(true); } catch { setCopied(false); }
      field.remove();
    }
  };
  return <main id="main-content">
    <PageHero
      crumb="Donate"
      kicker="Giving"
      title={<>Give to NIFES Conference Centre <em>today.</em></>}
      copy="Your gift goes towards the total completion of the Conference Centre project at Kwali, Abuja."
      image={construction[11]}
      actions={<ButtonLink href={donation.action} variant="primary" external>Give online</ButtonLink>}
      meta={[['Project', 'NIFES Conference Centre'], ['Goal', '₦5 billion'], ['Location', 'Kwali, Abuja']]}
    />

    <section className="section donate-page" id="give">
      <div className="container">
        <SectionHead
          kicker="Ways to give"
          title={<>Choose the way that <em>works for you.</em></>}
          copy="Give online through Flutterwave or make a direct transfer to the NIFES project account. Both options are published by the official Conference Centre website."
        />
        <div className="donate-panel">
          <div className="donate-tabs" role="tablist" aria-label="Donation method">
            <button type="button" role="tab" id="online-tab" aria-selected={tab === 'online'} aria-controls="online" className={tab === 'online' ? 'is-active' : ''} onClick={() => changeTab('online')}>Online Payment</button>
            <button type="button" role="tab" id="bank-tab" aria-selected={tab === 'bank'} aria-controls="bank" className={tab === 'bank' ? 'is-active' : ''} onClick={() => changeTab('bank')}>Direct Payment Through Bank</button>
          </div>

          {tab === 'online' && <div className="donate-panel__body" role="tabpanel" id="online" aria-labelledby="online-tab">
            <div className="donate-panel__intro"><Icon name="heart" size={22} /><p>Give securely through Flutterwave. Choose a one-time gift or a recurring rhythm.</p></div>
            <div className="donate-options">
              {donation.online.map((option, index) => <article className="donate-option" key={option.label}>
                <span className="donate-option__index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{option.label}</h3>
                <a href={option.href} target="_blank" rel="noopener noreferrer" className="btn btn--outline donate-option__btn"><span>Click to give</span><Icon name="upRight" size={15} /></a>
              </article>)}
            </div>
            <p className="donate-panel__note"><Icon name="check" size={14} />Online payments are processed by Flutterwave. The links open in a new tab.</p>
          </div>}

          {tab === 'bank' && <div className="donate-panel__body" role="tabpanel" id="bank" aria-labelledby="bank-tab">
            <div className="bank-card">
              <div className="bank-card__head"><Kicker>Direct bank transfer</Kicker><Icon name="bank" size={28} /></div>
              <dl>
                <div><dt>Account name</dt><dd>{donation.bank.accountName}</dd></div>
                <div><dt>Account number</dt><dd><strong>{donation.bank.accountNumber}</strong><button type="button" onClick={copyAccount} aria-label="Copy account number">{copied ? <Icon name="check" size={16} /> : <Icon name="copy" size={16} />}<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span></button></dd></div>
                <div><dt>Bank</dt><dd>{donation.bank.bank}</dd></div>
              </dl>
            </div>
            <div className="bank-aside">
              <h3>Giving by transfer?</h3>
              <p>For help with a direct transfer, contact the project team at the NIFES national office.</p>
              <ArrowLink href={`mailto:${brand.email}?subject=NIFES%20Conference%20Centre%20transfer`}>Email the project team</ArrowLink>
            </div>
          </div>}
        </div>
      </div>
    </section>

    <section className="section donate-purpose">
      <div className="container donate-purpose__grid">
        <figure className="donate-purpose__media"><Photo image={construction[2]} sizes="(max-width: 900px) 100vw, 48vw" /><figcaption><span>Auditorium construction</span><span>Official project photograph</span></figcaption></figure>
        <div className="donate-purpose__copy">
          <Kicker>Where your gift goes</Kicker>
          <h2>Towards the total <em>completion.</em></h2>
          <p>{project.lead}</p>
          <p>{project.body}</p>
          <div className="donate-purpose__actions"><ButtonLink href={donation.action} variant="primary" external>Give online</ButtonLink><ButtonLink href="/project/" variant="outline">See the progress</ButtonLink></div>
        </div>
      </div>
    </section>

    <CtaBand
      kicker="Questions about giving?"
      title={<>Speak with <em>the team.</em></>}
      copy="For project, partnership or giving enquiries, contact the NCCD desk at the NIFES national office."
      primary={{ href: '/contact/', label: 'Contact the team' }}
      secondary={{ href: `mailto:${brand.email}`, label: 'Email the project team' }}
    />
  </main>;
}
