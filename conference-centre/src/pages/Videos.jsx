import React from 'react';
import { brand, videos } from '../data';
import { ArrowLink, ButtonLink, CtaBand, Icon, Kicker, PageHero, VideoEmbed } from '../components/ui';

export default function VideosPage() {
  return <main id="main-content">
    <PageHero
      variant="minimal"
      crumb="Videos"
      kicker="Watch"
      title={<>See the vision <em>take shape.</em></>}
      copy="Two films from Nifes National document the Conference Centre development and the ₦5 billion project."
      meta={[['Films', '02'], ['Channel', 'Nifes National'], ['Source', 'YouTube']]}
      actions={<ButtonLink href={brand.youtubeUrl} variant="outline" external>Visit the NIFES channel</ButtonLink>}
    />

    <section className="section videos-page">
      <div className="container">
        <div className="videos-page__feature">
          <VideoEmbed video={videos[0]} />
          <div className="videos-page__meta">
            <Kicker>Film 01</Kicker>
            <h2>{videos[0].title}</h2>
            <p>Published by {videos[0].author} on YouTube. The film accompanies the official Conference Centre development project.</p>
            <ArrowLink href={videos[0].url} external>Watch on YouTube</ArrowLink>
          </div>
        </div>

        <div className="videos-page__grid">
          <div className="videos-page__card">
            <VideoEmbed video={videos[1]} />
            <div><span>Film 02</span><h3>{videos[1].title}</h3><p>Published by {videos[1].author} on YouTube.</p><ArrowLink href={videos[1].url} external>Watch on YouTube</ArrowLink></div>
          </div>
          <div className="videos-page__note">
            <Kicker>From the source</Kicker>
            <h3>Original video, original link.</h3>
            <p>The films remain hosted on the NIFES National YouTube channel. The redesign preserves the original video references rather than rehosting third-party media.</p>
            <a href={brand.youtubeUrl} target="_blank" rel="noopener noreferrer" className="videos-page__channel"><Icon name="external" size={18} /><span>Nifes National on YouTube</span><Icon name="upRight" size={14} /></a>
          </div>
        </div>
      </div>
    </section>

    <CtaBand
      kicker="The work behind the films"
      title={<>A project in <em>progress.</em></>}
      copy="See the construction photographs, read the project overview or give towards the completion of the Centre."
      primary={{ href: '/project/', label: 'See the project' }}
      secondary={{ href: '/donate/', label: 'Give to the project' }}
    />
  </main>;
}
