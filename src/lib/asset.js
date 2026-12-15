// Files in public/ are served from the site root, and the site root is not the
// same in development and on GitHub Pages, so every image path goes through
// asset().
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path) => `${basePath}${path}`;
