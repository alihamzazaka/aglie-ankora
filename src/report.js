// Report a guide problem (PB-13) and missing information from an empty search (PB-16).
// There is no backend: a report opens the repository's issue form, already filled in.
// The team sees every report in one list (REPORTS_URL) and resolves it by closing the issue.
const REPO = 'https://github.com/alihamzazaka/aglie-ankora';
const MISSING = '(none: missing information)';

export const REPORTS_URL = `${REPO}/issues?q=label%3A%22guide+problem%22`;

export function reportUrl({ guide = null, query = null, lang }) {
  const params = new URLSearchParams({
    template: 'guide-problem.yml',
    title: guide ? `Guide problem: ${guide}` : `Missing information: ${query}`,
    guide: guide || MISSING,
    language: lang,
  });
  if (query) params.set('details', `I searched for "${query}" and found nothing.`);
  return `${REPO}/issues/new?${params}`;
}
