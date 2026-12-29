/**
 * Integration Adapter for Official Indian Government Information Sources.
 *
 * NOTE: Official government APIs (e.g., API Setu, MyScheme, NCS, DigiLocker)
 * require authorized institutional credentials. Where live APIs are unavailable,
 * this adapter clearly labels returned records as demo data.
 */

export interface ExternalSourceStatus {
  source: string;
  connected: boolean;
  mode: 'LIVE' | 'DEMO';
  description: string;
}

export function getExternalSourcesStatus(): ExternalSourceStatus[] {
  return [
    {
      source: 'MyScheme / India.gov.in Adapter',
      connected: false,
      mode: 'DEMO',
      description: 'Using curated demo scheme records. Connect official API Setu credentials to enable live sync.',
    },
    {
      source: 'National Career Service (NCS) / SSC / UPSC Adapter',
      connected: false,
      mode: 'DEMO',
      description: 'Using realistic demo recruitment notifications.',
    },
    {
      source: 'CPGRAMS Grievance Adapter',
      connected: false,
      mode: 'DEMO',
      description: 'Manual & local database tracking active.',
    },
  ];
}
