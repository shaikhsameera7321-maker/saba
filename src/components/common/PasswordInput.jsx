import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function PasswordInput({ label, error, ...props }) {
  const [visible, setVisible] = useState(false);
  const id = useId();

  return (
    <div className="field">
      {label && <label className="field-label" htmlFor={id}>{label}</label>}
      <span className={`password-input-wrap ${error ? 'input-error' : ''}`}>
        <input
          id={id}
          className="input password-input"
          type={visible ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        <button
          className="password-toggle"
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </span>
      {error && <span className="field-error" id={`${id}-error`}>{error}</span>}
    </div>
  );
}
