export const gateNames = Object.freeze(['contract','registration','execution','authorization','confirmation','lifecycle','security']);
export function reviewAssessment(report = {}) {
  const blockers = [];
  if (!report.action?.trim()) blockers.push('Action: name not recorded');
  for (const name of gateNames) {
    const gate = report.gates?.[name];
    if (!gate) blockers.push(name + ': missing gate');
    else if (gate.status === 'not applicable' && !gate.reason?.trim()) blockers.push(name + ': missing justification');
    else if (gate.status === 'pass' && !gate.evidence?.trim()) blockers.push(name + ': missing evidence reference');
    else if (!['pass','not applicable'].includes(gate.status)) blockers.push(name + ': ' + gate.status);
  }
  if (!report.environment?.browser || report.environment.browser === 'not recorded') blockers.push('Environment: browser not recorded');
  if (!report.environment?.apiRevision?.trim() || report.environment.apiRevision.startsWith('Fill in ')) blockers.push('Environment: API/library revision not recorded');
  if (!['native','polyfill'].includes(report.environment?.mode)) blockers.push('Environment: execution mode not recorded');
  return { action:report.action, decision:blockers.length ? 'blocked' : 'ready for human review', blockers, limitation:'Checks evidence completeness, not truth, browser support or release approval' };
}
