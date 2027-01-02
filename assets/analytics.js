/* Public website ID only. An empty ID leaves analytics completely disabled. */
(() => {
  'use strict';
  const websiteId = document.currentScript?.dataset.websiteId || '';
  const allowedDomains = new Set(['lipengfei.top', 'www.lipengfei.top']);
  const allowedPages = new Set([
    '/', '/index.html', '/articles.html',
    '/roadster-thrusters.html', '/automobile-development.html', '/edge-information-architecture.html', '/cloud-service-sales.html', '/cloud-service-choices.html', '/porter-trilogy.html', '/terminal-reference-design-spec.html', '/vscode-terminal-reference.html', '/positive-emotions.html', '/negative-emotions.html', '/drunkards-walk.html', '/article-writing-workflow.html', '/jotora-technical-choices.html', '/personal-website-build.html', '/ai-cloud-api-basics.html', '/model-api-guide.html', '/ai-service-business.html', '/phoenix-project.html', '/white-horse.html', '/spin-selling.html', '/personal-review.html', '/microsoft-writing-guide.html', '/human-resources.html', '/resident-evil-aesthetics.html', '/the-shining.html', '/ui-visual-spec.html', '/design-systems-guide.html', '/sara-soueidan-visual-analysis.html', '/tania-rascia-visual-analysis.html', '/jotora-ui-visual-spec.html', '/jotora-app-ui-visual-spec.html', '/rembrandt-lighting.html', '/zara-visual-style.html', '/trust-and-security.html', '/clothing-color-perception.html', '/zara-brand-character.html', '/sanfu-brand-character.html', '/the-shining-opening-music.html', '/green-colour-study.html', '/kotori-kawashima-photography.html', '/zara-studio-aw26-women.html', '/zara-studio-aw26-men.html', '/musinsa-standard-style.html', '/canon-camera-introduction.html', '/soloprod-production.html', '/womens-accessories-style.html', '/mens-accessories-style.html', '/what-am-i-pursuing.html', '/reading-portrait-photographs.html', '/larry-sultan-pictures-from-home.html', '/zara-uniqlo-store-space.html', '/makeup-basics.html', '/birth-of-venus.html', '/the-shining-costume-colours.html', '/makeup-looks.html', '/eyewear-style.html', '/mens-hairstyle.html', '/zara-seated-portrait.html', '/shoes-and-trouser-hems.html', '/ai-article-writing-standard.html', '/womens-bag-styling.html', '/mens-bag-styling.html', '/zara-black-group-portrait.html', '/zara-military-jacket.html', '/red-clothing-expression.html', '/nikoand-brand-character.html', '/womens-earrings.html', '/watch-and-cuffs.html', '/zara-model-selection.html', '/zara-colour-relationships.html', '/clothing-materials.html', '/self-consistency.html', '/clothing-details.html', '/clothing-detail-origins.html', '/beautiful-myth-music.html', '/uniform-elements.html', '/zara-outfit-expression.html', '/suit-shape.html', '/work-review-2025-11.html', '/back-and-close.html', '/image-component-interactions.html', '/macau-casino-immersion.html', '/clothing-comfort.html', '/ui-component-library-origins.html', '/interface-spatial-layers.html', '/night-watch-visual-order.html', '/last-supper-visual-order.html', '/anatomy-lesson-visual-order.html', '/staalmeesters-visual-order.html', '/luoshen-six-laws.html', '/workbench-surfaces.html', '/workbench-operation-scope.html', '/houdini-inspectable-workflow.html', '/grande-jatte-visual-order.html', '/reading-laozi-zhuangzi.html', '/workbench-workflows.html', '/vscode-activity-bar-ux.html', '/vscode-color-semantics.html', '/vscode-editor-marks.html', '/han-xizai-visual-order.html', '/vscode-motion-journey.html', '/houdini-shot-journey.html', '/workspace-bottom-panel.html', '/workspace-task-relations.html', '/creative-tools-three-honesties.html', '/houdini-workspace-judgment.html', '/houdini-creative-intent.html', '/uiux-engineering-design-spec.html', '/houdini-information-architecture.html', '/vscode-information-architecture.html', '/nuke-information-architecture.html', '/uiux-engineering-design-spec-guide.html', '/vscode-workbench-design.html', '/vscode-editor-feedback.html', '/vscode-minimap-layout.html', '/vscode-long-file-navigation.html', '/vscode-editor-layout.html', '/vscode-layout-thinking-beginners.html', '/creative-platform-code-editor-ux.html', '/nuke-information-architecture-quick-read.html', '/houdini-information-architecture-quick-read.html', '/vscode-layout-thinking-beginners-quick-read.html', '/vscode-long-file-navigation-quick-read.html', '/vscode-workbench-switching.html', '/vscode-user-evidence.html', '/vscode-visual-direction.html', '/preview-window-controls.html', '/preview-definition.html', '/vscode-motion-design.html', '/vscode-user-research.html', '/vscode-ai-timing.html', '/vscode-product-design-guidelines.html', '/vscode-diff-design.html', '/vscode-merge-conflicts.html', '/vscode-diagnosis.html', '/vscode-workbench-layout.html', '/houdini-tool-placement.html', '/vscode-agent-interaction.html', '/vscode-generative-interface.html', '/vscode-agent-design-system.html', '/vscode-cross-device-continuity.html', '/vscode-multimodal-interaction.html', '/vscode-agent-multitasking.html', '/vscode-interaction-timing.html', '/vscode-adaptive-layout.html', '/vscode-problem-description.html', '/vscode-task-analysis.html', '/vscode-b2b-b2c.html', '/vscode-design-decisions.html', '/vscode-design-handoff.html', '/vscode-action-hierarchy.html', '/vscode-action-scope.html', '/vscode-feature-placement.html', '/vscode-function-grouping.html', '/uiux-control-selection.html', '/uiux-default-values.html', '/uiux-action-confirmation.html', '/vscode-agent-intent-clarification.html', '/vscode-agent-proactive-recommendations.html', '/vscode-agent-task-execution-feedback.html', '/vscode-agent-task-recovery.html', '/vscode-agent-proactive-recommendations-notes.html', '/vscode-agent-intent-clarification-notes.html', '/vscode-agent-task-execution-feedback-notes.html', '/vscode-agent-task-recovery-notes.html', '/vscode-agent-result-review.html', '/vscode-agent-result-review-notes.html', '/vscode-agent-authorization-control.html', '/vscode-agent-authorization-control-notes.html', '/vscode-agent-context-management-notes.html', '/vscode-agent-context-management.html', '/vscode-agent-explainability-notes.html', '/vscode-agent-explainability.html', '/vscode-agent-personalization-notes.html', '/vscode-agent-personalization.html', '/vscode-agent-multimodal-notes.html', '/vscode-agent-multimodal.html', '/vscode-agent-task-allocation-notes.html', '/vscode-agent-task-allocation.html',
    '/compute-industry-five-forces.html', '/slides-example.html', '/life-notes.html', '/website-ui-baseline.html',
  ]);
  if (!allowedDomains.has(location.hostname) || !allowedPages.has(location.pathname)) return;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(websiteId)) return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  const events = new Set(['resume_open', 'resume_download_click', 'resume_pdf_open']);
  // Only send page paths and referrer origins, never query strings or custom identity data.
  window.gomaasAnalyticsBeforeSend = (type, payload) => {
    if (type !== 'event' || (payload.name && !events.has(payload.name))) return false;
    const clean = { ...payload };
    const url = new URL(clean.url || location.pathname, location.origin);
    if (!allowedPages.has(url.pathname)) return false;
    clean.url = url.pathname === '/index.html' ? '/' : url.pathname;
    try { clean.referrer = clean.referrer ? new URL(clean.referrer).origin : ''; }
    catch { clean.referrer = ''; }
    delete clean.data;
    delete clean.id;
    return clean;
  };
  const tracker = document.createElement('script');
  tracker.src = 'https://cloud.umami.is/script.js';
  tracker.async = true;
  tracker.dataset.websiteId = websiteId;
  tracker.dataset.domains = [...allowedDomains].join(',');
  tracker.dataset.excludeSearch = 'true';
  tracker.dataset.excludeHash = 'true';
  tracker.dataset.doNotTrack = 'true';
  tracker.dataset.beforeSend = 'gomaasAnalyticsBeforeSend';
  // Observe clicks without preventing navigation or changing native downloads.
  document.addEventListener('click', (event) => {
    const name = event.target.closest?.('[data-gomaas-event]')?.dataset.gomaasEvent;
    if (!events.has(name) || !window.umami?.track) return;
    try { Promise.resolve(window.umami.track(name)).catch(() => {}); }
    catch { /* Analytics must never interfere with the link. */ }
  }, { capture: true, passive: true });
  document.head.appendChild(tracker);
})();
