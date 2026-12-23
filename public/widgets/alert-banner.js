/** Render promotional banner HTML from CMS payload. */

export function mountBanner(container, payload) {
  const title = payload.title || "Welcome";
  const body = payload.body || "";
  container.innerHTML = `<h2>${title}</h2><p>${body}</p>`;
}