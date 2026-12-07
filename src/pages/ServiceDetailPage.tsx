import React from 'react';
import { Navigate, useParams } from 'react-router-dom';

const LEGACY_SLUG_ROUTES: Record<string, string> = {
  identity: '/services/branding-experiences/',
  branding: '/services/branding-experiences/',
  'uxui-design': '/services/digital-products/',
  'mobile-app-design': '/services/digital-products/',
  mvp: '/services/digital-products/',
  'web-design': '/services/digital-marketing/',
  animation: '/services/branding-experiences/',
  'social-media-visuals': '/services/digital-marketing/',
};

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const target = (slug && LEGACY_SLUG_ROUTES[slug]) || '/services/';
  return <Navigate to={target} replace />;
};
