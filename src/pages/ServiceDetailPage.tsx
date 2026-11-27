import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DIGITAL_SERVICES, WORKS_DATA } from '../data/siteData';
import { ArrowDownSvg, ArrowRightSvg, StarSvg } from '../components/SvgIcons';
import './ServiceDetailPage.css';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = DIGITAL_SERVICES.find((s) => s.slug === slug) || DIGITAL_SERVICES[1];
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const others = DIGITAL_SERVICES.filter((s) => s.slug !== service.slug);
  const relatedWorks = WORKS_DATA.slice(0, 3);

  const setRadialOrigin = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--left', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--top', `${e.clientY - rect.top}px`);
  };

  return (
    <main>
      <section className="service-head">
        <div className="service-head-kicker">/ Services</div>
        <div className="service-head-marquee">
          <div className="service-head-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <div className="service-head-item" key={i}>
                <span>{service.name}</span>
                <StarSvg color="rgba(255,255,255,0.32)" />
              </div>
            ))}
          </div>
        </div>

        <div className="service-head-box">
          <video
            src="https://fancy.design/static/video/Box_black.mp4"
            poster="https://fancy.design/static/img/graphics/box.webp"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </section>

      <section className="service-descr">
        <p className="js_detect-scroll">{service.lead}</p>
      </section>

      <section className="service-offer">
        <div className="service-offer-sticky">/ We offer</div>

        <div className="service-offer-list">
          {service.offers.map((offer, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={offer.title}
                className={`service-offer-el ${isOpen ? 'open' : ''}`}
                onMouseEnter={setRadialOrigin}
                onMouseLeave={setRadialOrigin}
              >
                <button
                  type="button"
                  className="service-offer-btn"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span>{offer.title}</span>
                  <span className="service-offer-arrow">
                    <ArrowDownSvg size={20} />
                  </span>
                </button>
                <div className="service-offer-body" style={{ maxHeight: isOpen ? 240 : 0 }}>
                  <p>{offer.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="service-works-section">
        <div className="service-head-kicker">/ Discover {service.name}</div>
        <div className="service-works-grid">
          {relatedWorks.map((w) => (
            <Link key={w.slug} to={`/works/${w.slug}`} className="service-work-card" data-hover-text="View">
              <div className="service-work-media">
                {w.mediaType === 'video' ? (
                  <video src={w.mediaUrl} autoPlay loop muted playsInline />
                ) : (
                  <img src={w.mediaUrl} alt={w.title} />
                )}
              </div>
              <div className="service-work-meta">
                <strong>{w.title}</strong>
                <span style={{ opacity: 0.55 }}>{w.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="service-others">
        <div className="service-head-kicker">/ Other Services</div>
        <div className="service-others-grid">
          {others.map((other) => (
            <Link
              key={other.slug}
              to={`/services/${other.slug}`}
              className="service-other-el"
              onMouseEnter={setRadialOrigin}
              onMouseLeave={setRadialOrigin}
            >
              <span>{other.name}</span>
              <span className="service-other-arrow">
                <ArrowRightSvg size={24} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};
