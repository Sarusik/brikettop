const analyticsBanner = document.querySelector('.analytics-banner');
const analyticsSettings = document.querySelector('.analytics-settings');
const analyticsKey = 'brikettop-analytics-consent';
let analyticsChoice;

try {
  analyticsChoice = localStorage.getItem(analyticsKey);
} catch {
  // If storage is unavailable, the next page asks again.
}

function analyticsConsent(choice) {
  window.clarity('consentv2', { analytics_Storage: choice, ad_Storage: 'denied' });
}

function startAnalytics() {
  if (window.clarity) return;
  window.clarity = function (...args) {
    (window.clarity.q ||= []).push(args);
  };
  analyticsConsent('granted');
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.clarity.ms/tag/zody1lp488';
  document.head.append(tag);
}

analyticsSettings.hidden = false;
analyticsBanner.hidden = analyticsChoice === 'granted' || analyticsChoice === 'denied';
if (analyticsChoice === 'granted') startAnalytics();

analyticsSettings.addEventListener('click', () => {
  analyticsBanner.hidden = false;
  analyticsBanner.querySelector('button').focus();
});

for (const button of analyticsBanner.querySelectorAll('[data-analytics]')) {
  button.addEventListener('click', () => {
    analyticsChoice = button.dataset.analytics;
    let saved = false;
    try {
      localStorage.setItem(analyticsKey, analyticsChoice);
      saved = true;
    } catch {
      // The current selection still applies to this page.
    }

    analyticsBanner.hidden = true;
    analyticsSettings.focus({ preventScroll: true });

    if (analyticsChoice === 'granted') {
      startAnalytics();
    } else if (window.clarity) {
      analyticsConsent('denied');
      if (saved) location.reload();
    }
  });
}
