export function validateRequest({ title, description }) {
  const errors = {};
  if (!title?.trim()) errors.title = 'Enter a short request title.';
  if (!description?.trim()) errors.description = 'Tell us a little more about your request.';
  if (description?.trim().length > 1200) errors.description = 'Keep the description under 1,200 characters.';
  return errors;
}
