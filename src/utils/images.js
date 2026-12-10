export function photoUrl(src) {
  return src.startsWith('/') ? src : `${import.meta.env.BASE_URL}${src}`;
}
