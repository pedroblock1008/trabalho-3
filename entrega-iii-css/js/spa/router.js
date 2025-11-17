export function navigateTo(hash) {
  const path = hash.replace('#', '') || 'home';
  window.location.hash = '#' + path;
}

export async function router(routes, outletId='app') {
  const hash = window.location.hash.replace('#', '') || 'home';
  const route = routes[hash] || routes['404'] || routes['home'];
  const outlet = document.getElementById(outletId);
  if(!outlet) return;
  outlet.innerHTML = await route();
}
