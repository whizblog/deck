import { loadPosts } from '../../lib/whiz.mjs';
import { validateEntries } from '../../lib/model.mjs';
export const starter = 'deck',
  title = 'Deck',
  description =
    'A presentation rendered from Whiz posts with slide layouts, keyboard navigation, and speaker notes.';
let pending;
export const getPosts = () =>
  (pending ??= loadPosts(starter, { ...process.env, ...import.meta.env }).then(
    validateEntries,
  ));
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
