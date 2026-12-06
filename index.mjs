export function auditSetCookie(header) {
  const h = String(header);
  const missing = ['Secure', 'HttpOnly', 'SameSite='].filter(f => !new RegExp(f, 'i').test(h));
  return { hardened: missing.length === 0, missing };
}
