export default function Input({ label, error, as = 'input', ...props }) {
  const Element = as;
  return (
    <label className="field">
      {label && <span className="field-label">{label}</span>}
      <Element className={`input ${error ? 'input-error' : ''}`} {...props} />
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}
