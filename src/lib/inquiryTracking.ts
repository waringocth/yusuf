export function trackInquirySuccess() {
  const page = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  try {
    (page.dataLayer ??= []).push({ event: 'kilinc_inquiry_success' });
  } catch {
    // Tracking errors must not change a successful submission into a failed one.
  }
}
