// ============================================================================
// BUSINESS HEADER COMPONENT
// ============================================================================

import { BUSINESS_INFO } from './constants';

export const BusinessHeader = () => {
  return (
    <div className="text-center mb-4 pb-4 border-b">
      <h1 className="text-2xl font-bold">{BUSINESS_INFO.name}</h1>
      <p className="text-xs text-muted-foreground mt-1">{BUSINESS_INFO.tagline}</p>
      <p className="text-xs text-muted-foreground">Tel: {BUSINESS_INFO.phone}</p>
    </div>
  );
};
