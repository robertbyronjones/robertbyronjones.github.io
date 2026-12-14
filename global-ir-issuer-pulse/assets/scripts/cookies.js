/**
 * Lodash escapeRegExp function
 * Source: https://github.com/lodash/lodash/blob/4.17.11/lodash.js
 * Used to match `RegExp`
 * [syntax characters](http://ecma-international.org/ecma-262/7.0/#sec-patterns).
 */
const reRegExpChar = /[\\^$.*+?()[\]{}|]/g,
  reHasRegExpChar = RegExp(reRegExpChar.source);

function escapeRegExp(string) {
  return (string && reHasRegExpChar.test(string))
    ? string.replace(reRegExpChar, '\\$&')
    : string;
}


// Size optimized functions for creating, reading and erasing cookies in JavaScript.
// source: https://plainjs.com/javascript/utilities/set-cookie-get-cookie-and-delete-cookie-5/

export function getCookie(name) {
  const k = escapeRegExp(name);
  const v = document.cookie.match(`(^|;) ?${k}=([^;]*)(;|$)`);
  return v ? v[2] : null;
}

export function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + 24 * 60 * 60 * 1000 * days);
  // eslint-disable-next-line prefer-template
  document.cookie = name + '=' + value + ';path=/;expires=' + d.toGMTString() + ';domain=.nasdaq.com';
}

export function deleteCookie(name) {
  setCookie(name, '', -1);
}

export function listCookies() {
  const k = document.cookie.split('; ').map(c => c.split('=')[0]);
  return k;
}
