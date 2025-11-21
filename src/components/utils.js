export function isColliding(aEl, bEl) {
  if (!aEl || !bEl) return false;
  const a = aEl.getBoundingClientRect();
  const b = bEl.getBoundingClientRect();
  return !(
    a.right < b.left ||
    a.left > b.right ||
    a.bottom < b.top ||
    a.top > b.bottom
  );
}