import { SITE_CONFIG } from '../data/siteConfig';
import { EditorialFade, MaskedLine } from '../components/MotionPrimitives';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const contactStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact | ${SITE_CONFIG.name}`,
    description:
      'Get in touch with Manila Trend Trackers for editorial inquiries, creative collaborations, and partnership opportunities.',
  };

  const inquiryChannels = [
    {
      number: '01',
      title: 'Editorial Inquiries',
      description:
        'Story pitches, cultural dispatches, press previews, and editorial notes from Manila’s creative community.',
      subject: 'Editorial Inquiry — Manila Trend Trackers',
    },
    {
      number: '02',
      title: 'Creative Collaborations',
      description:
        'Photography commissions, visual essays, styling direction, and independent creative projects.',
      subject: 'Creative Collaboration — Manila Trend Trackers',
    },
    {
      number: '03',
      title: 'Partnership Inquiries',
      description:
        'Brand alignments, cultural event coverage, and curated publication partnerships.',
      subject: 'Partnership Inquiry — Manila Trend Trackers',
    },
  ];

  return (
    <>
      <SeoHead
        title={`Contact | ${SITE_CONFIG.name}`}
        description="Contact Manila Trend Trackers for editorial inquiries, creative collaborations, and partnership opportunities."
        pathname="/contact"
        structuredData={contactStructuredData}
      />

      <section className="bg-[#F5F2EB] pt-28 pb-20 text-[#141414] sm:pt-36 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#792B38]">
            Get in Touch
          </p>
          <h1 className="mt-4 font-serif text-[clamp(3rem,8vw,7rem)] font-normal leading-[0.9] tracking-[-0.03em]">
            <MaskedLine immediate>Contact</MaskedLine>
          </h1>

          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#141414]/15 pt-10 md:grid-cols-12">
            <EditorialFade immediate delay={0.1} className="md:col-span-6">
              <p className="font-serif text-2xl leading-snug text-[#141414] sm:text-3xl">
                Let&apos;s Start a Conversation.
              </p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#141414]/80">
                For editorial inquiries, creative collaborations, and partnership opportunities, write directly to our editorial desk.
              </p>
            </EditorialFade>

            <EditorialFade immediate delay={0.18} className="md:col-span-5 md:col-start-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#A5A29B]">
                Direct Email
              </p>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="mtt-underline-link mt-3 min-h-[44px] items-center break-all font-serif text-2xl text-[#792B38] sm:text-3xl"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#141414]/60">
                Manila, Philippines
              </p>
            </EditorialFade>
          </div>

          {/* Three inquiry channels */}
          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#141414]/15 pt-12 md:grid-cols-3">
            {inquiryChannels.map((channel, index) => (
              <EditorialFade key={channel.number} delay={index * 0.08} className="space-y-4">
                <span className="text-xs tabular-nums text-[#792B38]">{channel.number}</span>
                <h2 className="font-serif text-2xl text-[#141414] sm:text-3xl">
                  {channel.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#141414]/75">
                  {channel.description}
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(channel.subject)}`}
                  className="mtt-underline-link min-h-[44px] items-center text-xs font-medium uppercase tracking-[0.2em] text-[#141414]"
                >
                  Email Desk
                </a>
              </EditorialFade>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
