import type { Metadata } from 'next';
import inventory from '../../../../docs/definitions/component-audit/approvals.json';
import { AuditDashboard } from './AuditDashboard';
import type { Review } from './audit';
import { readAuditCoverage } from './coverage.server';

export const metadata: Metadata = { title: 'Component audit · Kiskadee Showcase' };

export default function ComponentAuditPage() {
  return <AuditDashboard coverage={readAuditCoverage()} reviews={inventory.reviews as Review[]} />;
}
