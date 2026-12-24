/* One audit step: the login screen, which the signed-in screen list does not include.
   Used by: node scripts/desktop-compare.js --script=scripts/login-screen-step.js */
const o = document.getElementById('loginOverlay');
o.style.display = 'flex';
return true;
