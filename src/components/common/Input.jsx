import styles from './Input.module.css';

const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  error,
  helperText,
  icon,
  className = ''
}) => {
  const inputClasses = [
    styles.input,
    error && styles.error,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={styles['input-group']}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div className={icon ? styles['input-wrapper'] : ''}>
        {icon && <span className={styles['input-icon']}>{icon}</span>}
        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={inputClasses}
        />
      </div>
      
      {error && <span className={styles['error-message']}>{error}</span>}
      {helperText && !error && (
        <span className={styles['helper-text']}>{helperText}</span>
      )}
    </div>
  );
};

export const TextArea = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  error,
  helperText,
  rows = 4,
  className = ''
}) => {
  const textareaClasses = [
    styles.input,
    styles.textarea,
    error && styles.error,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={styles['input-group']}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        rows={rows}
        className={textareaClasses}
      />
      
      {error && <span className={styles['error-message']}>{error}</span>}
      {helperText && !error && (
        <span className={styles['helper-text']}>{helperText}</span>
      )}
    </div>
  );
};

export const Select = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  disabled = false,
  error,
  helperText,
  placeholder = 'Select an option',
  className = ''
}) => {
  const selectClasses = [
    styles.input,
    styles.select,
    error && styles.error,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={styles['input-group']}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={selectClasses}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {error && <span className={styles['error-message']}>{error}</span>}
      {helperText && !error && (
        <span className={styles['helper-text']}>{helperText}</span>
      )}
    </div>
  );
};

export default Input;
