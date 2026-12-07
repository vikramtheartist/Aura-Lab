import React from 'react';
import { useLocation } from 'react-router-dom';
import { CALENDLY_URL } from '../data/siteData';
import { RippleButton } from './RippleButton';
import { ArrowRightSvg } from './SvgIcons';

export const FloatingCallCTA: React.FC = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith('/contact')) return null;

  return (
    <div className="subscr-cover-link">
      <RippleButton
        href={CALENDLY_URL}
        external
        className="btn subscr-cover-pill"
        data-magnetic=""
      >
        <span>
          Let&apos;s get on a <span className="yellow-word">call</span>
        </span>
        <span className="subscr-cover-arrow">
          <ArrowRightSvg size={20} />
        </span>
      </RippleButton>
    </div>
  );
};
