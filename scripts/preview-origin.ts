// Vercel gives a deployment a unique URL and its branch an alias.
// Only this project's HTTPS preview origins may receive the automation header.
const allowed = /^https:\/\/writer-pdf-(?:git-[a-z0-9][a-z0-9-]*|[a-z0-9]{9})-shavindra\.vercel\.app\/?$/;

export const previewOrigin = (value: string): string => {
  if (!allowed.test(value)) {
    throw new Error('Expected a writer-pdf preview origin in E2E_BASE_URL');
  }
  return new URL(value).origin;
};
