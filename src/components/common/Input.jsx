/**
 * Input Component
 * Reusable input component
 */

import './Input.css';

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  disabled = false,
  required = false,
  fullWidth = false,
  ...props
}) => {
  const classNames = [
    'input-wrapper',
    fullWidth && 'input-wrapper--full-width',
    error && 'input-wrapper--error',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classNames}>
      {label && (
        <label htmlFor={name} className="input__label">
          {label}
          {required && <span className="input__required">*</span>}
        </label>
      )}
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className="input__field"
        {...props}
      />
      {error && <span className="input__error">{error}</span>}
    </div>
  );
};

export default Input;

