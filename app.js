(() => {
  'use strict';
  // Educational-only demo. No credentials are transmitted or persisted.
  const $ = (id) => document.getElementById(id);
  const sampleUsername = 'student';
  const samplePassword = 'Secure@123';
  const sampleMfaCode = '246810';
  const maxAttempts = 3;
  let failedAttempts = 0;
  let awaitingMfa = false;
  let authenticated = false;

  document.querySelectorAll('[data-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const field = $(button.dataset.toggle);
      const reveal = field.type === 'password';
      field.type = reveal ? 'text' : 'password';
      button.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
    });
  });

  const passwordInput = $('strengthPassword');
  const criteria = {
    criterionLength: (value) => value.length >= 12,
    criterionUpper: (value) => /[a-z]/.test(value) && /[A-Z]/.test(value),
    criterionNumber: (value) => /\d/.test(value),
    criterionSymbol: (value) => /[^A-Za-z0-9]/.test(value)
  };
  passwordInput.addEventListener('input', () => {
    const value = passwordInput.value;
    let score = 0;
    Object.entries(criteria).forEach(([id, test]) => {
      const passed = test(value);
      $(id).classList.toggle('met', passed);
      if (passed) score++;
    });
    if (!value) score = 0;
    const meter = $('strengthMeter');
    const label = $('strengthLabel');
    meter.style.width = `${score * 25}%`;
    meter.style.background = score <= 1 ? 'var(--red)' : score <= 3 ? 'var(--orange)' : 'var(--green)';
    label.className = score <= 1 ? 'weak' : score <= 3 ? 'medium' : 'strong';
    label.textContent = !value ? 'Not evaluated' : score <= 1 ? 'Weak' : score <= 3 ? 'Moderate' : 'Strong';
    if (!value) label.className = 'muted';
  });

  function setFeedback(element, message, type = '') {
    element.textContent = message;
    element.className = `feedback ${type}`.trim();
  }
  function updateAttempts() {
    $('attemptCount').textContent = `${failedAttempts} / ${maxAttempts}`;
    $('attemptMeter').style.width = `${failedAttempts / maxAttempts * 100}%`;
    $('lockBar').style.width = `${failedAttempts / maxAttempts * 100}%`;
    $('lockStatus').textContent = failedAttempts >= maxAttempts ? 'ACCOUNT STATUS: LOCKED' : `ACCOUNT STATUS: ACTIVE · ${maxAttempts - failedAttempts} ATTEMPT(S) LEFT`;
  }
  function lockAccount() {
    $('loginButton').disabled = true;
    $('username').disabled = true;
    $('loginPassword').disabled = true;
    $('loginFeedback').textContent = 'Account locked in this simulation after three failed attempts. Reset the demo to try again.';
    $('loginFeedback').className = 'feedback error';
  }

  $('loginButton').addEventListener('click', () => {
    if (failedAttempts >= maxAttempts || awaitingMfa || authenticated) return;
    const username = $('username').value.trim();
    const password = $('loginPassword').value;
    if (!username || !password) {
      setFeedback($('loginFeedback'), 'Enter both the demo username and password.', 'info');
      return;
    }
    if (username === sampleUsername && password === samplePassword) {
      awaitingMfa = true;
      $('loginButton').disabled = true;
      $('username').disabled = true;
      $('loginPassword').disabled = true;
      $('mfaBox').classList.remove('hidden');
      setFeedback($('loginFeedback'), 'Password accepted. Complete the second-factor check.', 'success');
      $('mfaCode').focus();
    } else {
      failedAttempts++;
      updateAttempts();
      if (failedAttempts >= maxAttempts) lockAccount();
      else setFeedback($('loginFeedback'), `Incorrect demo credentials. ${maxAttempts - failedAttempts} attempt(s) remaining.`, 'error');
    }
  });

  $('mfaButton').addEventListener('click', () => {
    if (!awaitingMfa || authenticated) return;
    const code = $('mfaCode').value.trim();
    if (!/^\d{6}$/.test(code)) {
      setFeedback($('mfaFeedback'), 'Enter the six-digit demo code.', 'info');
      return;
    }
    if (code === sampleMfaCode) {
      authenticated = true;
      $('mfaButton').disabled = true;
      $('successBox').classList.remove('hidden');
      setFeedback($('mfaFeedback'), 'Second factor verified successfully.', 'success');
    } else {
      setFeedback($('mfaFeedback'), 'Incorrect demo code. Try the displayed sample code.', 'error');
      $('mfaCode').value = '';
      $('mfaCode').focus();
    }
  });

  $('resetButton').addEventListener('click', () => {
    failedAttempts = 0;
    awaitingMfa = false;
    authenticated = false;
    ['username', 'loginPassword', 'mfaCode'].forEach((id) => { $(id).value = ''; $(id).disabled = false; });
    $('loginButton').disabled = false;
    $('mfaButton').disabled = false;
    $('mfaBox').classList.add('hidden');
    $('successBox').classList.add('hidden');
    setFeedback($('loginFeedback'), 'Waiting for login attempt.');
    setFeedback($('mfaFeedback'), 'Awaiting second factor.');
    updateAttempts();
  });

  $('mfaCode').addEventListener('keydown', (event) => { if (event.key === 'Enter') $('mfaButton').click(); });
  $('loginPassword').addEventListener('keydown', (event) => { if (event.key === 'Enter') $('loginButton').click(); });

  $('menuButton').addEventListener('click', () => $('sidebar').classList.toggle('open'));
  document.querySelectorAll('.nav-link').forEach((link) => link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    $('sidebar').classList.remove('open');
  }));
  updateAttempts();
})();
