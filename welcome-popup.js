(() => {
  const hostedSignup = 'https://sharonhousingtrust.com/subscribe';
  // Set a public POST endpoint once the mailing list provider supports this form.
  // The endpoint receives { email } and returns { subscribed: true } after acceptance.
  const subscriptionEndpoint = '';
  const sessionKey = 'sht-welcome';
  const delay = 3000;

  if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;

  let startedAt;
  try {
    const session = sessionStorage.getItem(sessionKey);
    if (session === 'shown') return;
    startedAt = Number(session) || Date.now();
    sessionStorage.setItem(sessionKey, String(startedAt));
  } catch {
    // Keep the popup off if session storage cannot enforce the once-per-session rule.
    return;
  }

  function offerWelcome() {
    if (sessionStorage.getItem(sessionKey) === 'shown') return;
    const active = document.activeElement;
    if (document.hidden || active?.closest('form, input, select, textarea, [contenteditable]:not([contenteditable="false"])')) {
      window.setTimeout(offerWelcome, 400);
      return;
    }

    showWelcome(active);
  }

  async function subscribe(email) {
    if (!subscriptionEndpoint) return false;

    const response = await fetch(subscriptionEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok || (await response.json()).subscribed !== true) {
      throw new Error('Subscription was not confirmed');
    }
    return true;
  }

  function showWelcome(previousFocus) {
    const dialog = document.createElement('dialog');
    dialog.className = 'welcome-popup';
    dialog.setAttribute('aria-labelledby', 'welcome-title');
    dialog.setAttribute('aria-describedby', 'welcome-description');
    dialog.innerHTML = `
      <div class="welcome-panel">
        <button class="welcome-close" type="button" aria-label="Close welcome pop-up" autofocus>
          <span aria-hidden="true">×</span>
        </button>
        <p class="welcome-label">Sharon Housing Trust</p>
        <h2 id="welcome-title">Stay Connected</h2>
        <p id="welcome-description">Receive updates on our housing initiatives, upcoming events, and the work we're doing to expand access to affordable housing.</p>
        <form class="welcome-form" novalidate>
          <label class="welcome-visually-hidden" for="welcome-email">Email address</label>
          <input id="welcome-email" name="email" type="email" autocomplete="email" required placeholder="Enter your email address." aria-describedby="welcome-error${subscriptionEndpoint ? '' : ' welcome-preview'}">
          <button class="welcome-button" type="submit">Join Our Email List</button>
          <p id="welcome-error" class="welcome-error" role="alert"></p>
          <p class="welcome-status" role="status"></p>
        </form>
        ${subscriptionEndpoint ? '' : `<p id="welcome-preview" class="welcome-preview">Preview only. <a href="${hostedSignup}">Sign up on the Trust’s website.</a></p>`}
        <section class="welcome-donation" aria-labelledby="welcome-donation-title">
          <h3 id="welcome-donation-title">Help Make Housing Possible</h3>
          <p>Your support helps create and preserve affordable housing in Sharon.</p>
          <a class="welcome-button welcome-button-outline" href="donate.html">Make a Donation</a>
        </section>
        <button class="welcome-later" type="button">Maybe later</button>
      </div>
    `;

    const form = dialog.querySelector('form');
    const email = form.elements.email;
    const submitButton = form.querySelector('button');
    const error = form.querySelector('.welcome-error');
    const status = form.querySelector('.welcome-status');
    let submitting = false;
    let subscribed = false;
    let pointerStartedOutside = false;

    email.addEventListener('input', () => {
      email.removeAttribute('aria-invalid');
      error.textContent = '';
      status.textContent = '';
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (submitting || subscribed) return;

      email.value = email.value.trim();
      if (!email.validity.valid) {
        email.setAttribute('aria-invalid', 'true');
        email.focus();
        error.textContent = 'Enter a valid email address to continue.';
        return;
      }

      email.removeAttribute('aria-invalid');
      error.textContent = '';
      submitting = true;
      email.readOnly = true;
      submitButton.setAttribute('aria-disabled', 'true');
      if (subscriptionEndpoint) status.textContent = 'Submitting…';

      try {
        subscribed = await subscribe(email.value);
        email.value = '';
        status.textContent = subscribed
          ? 'Thank you for joining the Trust’s email list!'
          : 'Preview complete. No email was sent or added to the mailing list.';
      } catch {
        status.textContent = '';
        error.textContent = 'We couldn’t confirm your subscription. Please try again.';
      } finally {
        submitting = false;
        if (!subscribed) {
          email.readOnly = false;
          submitButton.removeAttribute('aria-disabled');
        }
      }
    });

    const closeButton = dialog.querySelector('.welcome-close');
    const laterButton = dialog.querySelector('.welcome-later');
    const donateLink = dialog.querySelector('.welcome-donation a');

    for (const control of [closeButton, laterButton, donateLink]) {
      control.addEventListener('click', () => dialog.close());
    }
    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;

      if (event.shiftKey && document.activeElement === closeButton) {
        event.preventDefault();
        laterButton.focus();
      } else if (!event.shiftKey && document.activeElement === laterButton) {
        event.preventDefault();
        closeButton.focus();
      }
    });
    dialog.addEventListener('pointerdown', (event) => {
      pointerStartedOutside = event.target === dialog;
    });
    dialog.addEventListener('click', (event) => {
      if (pointerStartedOutside && event.target === dialog) dialog.close();
      pointerStartedOutside = false;
    });
    dialog.addEventListener('close', () => {
      document.documentElement.classList.remove('welcome-popup-open');
      dialog.remove();

      if (previousFocus instanceof HTMLElement && previousFocus !== document.body && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      } else {
        const main = document.querySelector('main');
        if (!main) return;
        if (!main.hasAttribute('tabindex')) {
          main.tabIndex = -1;
          main.addEventListener('blur', () => main.removeAttribute('tabindex'), { once: true });
        }
        main.focus({ preventScroll: true });
      }
    });

    document.body.append(dialog);
    dialog.showModal();
    document.documentElement.classList.add('welcome-popup-open');
    sessionStorage.setItem(sessionKey, 'shown');
  }

  window.setTimeout(offerWelcome, Math.max(0, delay - (Date.now() - startedAt)));
})();
