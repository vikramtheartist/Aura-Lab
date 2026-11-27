import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/free-mode';
import { CLIENT_REVIEWS } from '../data/siteData';
import { PlaySvg, Stars5Svg } from './SvgIcons';
import './ReviewsSection.css';

export const ReviewsSection: React.FC = () => {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalVideo, setModalVideo] = useState<string | null>(null);
  const [swiperInst, setSwiperInst] = useState<SwiperType | null>(null);

  return (
    <section className="reviews-section">
      <div className="reviews-head js_detect-scroll">
        <div>
          <div className="reviews-kicker">/ Review</div>
          <h2 className="reviews-title">What clients say</h2>
        </div>
      </div>

      <Swiper
        modules={[FreeMode]}
        slidesPerView="auto"
        spaceBetween={24}
        freeMode={{ enabled: true, sticky: true }}
        speed={400}
        onSwiper={setSwiperInst}
        onSlideChange={(sw) => setActiveIdx(sw.activeIndex)}
        className="reviews-swiper"
      >
        {CLIENT_REVIEWS.map((rev, idx) => {
          const isOpen = !!expanded[idx];
          const isLong = (rev.quote?.length || 0) > 220;

          return (
            <SwiperSlide key={rev.author} className="review-card">
              <div>
                <div className="review-top" style={{ marginBottom: 20 }}>
                  <div className="review-stars">
                    <Stars5Svg />
                  </div>
                </div>

                {rev.video ? (
                  <div
                    className="review-video-wrap"
                    onClick={() => setModalVideo(rev.video || null)}
                    data-hover-text="Play"
                  >
                    <img src={rev.avatar} alt={rev.author} />
                    <button type="button" className="review-play-btn" aria-label="Play video review">
                      <PlaySvg />
                    </button>
                  </div>
                ) : (
                  <div>
                    <p className={`review-quote ${!isOpen && isLong ? 'clamped' : ''}`}>{rev.quote}</p>
                    {isLong && (
                      <button
                        type="button"
                        className="review-read-more"
                        onClick={() => setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      >
                        {isOpen ? 'Show less' : 'Read more'}
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="review-author">
                <img className="review-avatar" src={rev.avatar} alt={rev.author} />
                <div>
                  <div className="review-author-name">{rev.author}</div>
                  <div className="review-author-company">{rev.company}</div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <div className="reviews-pagination-pill">
        <div className="reviews-pagination-inner">
          {CLIENT_REVIEWS.map((rev, i) => (
            <button
              key={rev.author}
              type="button"
              className={`reviews-dot ${activeIdx === i ? 'active' : ''}`}
              aria-label={`Slide ${i + 1}`}
              onClick={() => swiperInst?.slideTo(i)}
            />
          ))}
        </div>
      </div>

      {modalVideo && (
        <div className="modal-video" onClick={() => setModalVideo(null)}>
          <div className="modal-video-inner" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-video-close"
              onClick={() => setModalVideo(null)}
              aria-label="Close video"
            >
              ×
            </button>
            <video src={modalVideo} controls autoPlay playsInline style={{ width: '100%' }} />
          </div>
        </div>
      )}
    </section>
  );
};
