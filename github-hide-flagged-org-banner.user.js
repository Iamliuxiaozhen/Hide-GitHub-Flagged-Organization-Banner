// ==UserScript==
// @name         Hide GitHub Flagged Organization Banner
// @namespace    https://github.com/
// @version      1.0.0
// @description  Remove GitHub's flagged organization global error banner for a specific organization.
// @author       Oliver
// @match        https://github.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const ORGANIZATION_NAME = 'oliver-ForkHub';
  const BANNER_SELECTOR = 'section[aria-label="Error"].flash.flash-full.js-notice.flash-error';

  function isTargetBanner(element) {
    const heading = element.querySelector('h4');
    if (!heading) {
      return false;
    }

    const headingText = heading.textContent.trim().toLowerCase();
    return headingText === `the ${ORGANIZATION_NAME.toLowerCase()} organization has been flagged.`;
  }

  function removeTargetBanners(root) {
    if (!root || root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) {
      return;
    }

    const candidates = [];

    if (root.nodeType === Node.ELEMENT_NODE && root.matches(BANNER_SELECTOR)) {
      candidates.push(root);
    }

    candidates.push(...root.querySelectorAll(BANNER_SELECTOR));

    for (const candidate of candidates) {
      if (isTargetBanner(candidate)) {
        candidate.remove();
      }
    }
  }

  removeTargetBanners(document);

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        removeTargetBanners(node);
      }
    }
  });

  function startObserver() {
    if (!document.documentElement) {
      return;
    }

    removeTargetBanners(document);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  if (document.documentElement) {
    startObserver();
  } else {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  }
})();
