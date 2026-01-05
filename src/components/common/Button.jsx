import styles from './Button.module.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon = false,
  onClick, 
  disabled = false,
  type = 'button',
  className = ''
}) => {
  const classNames = [
    styles.button,
    styles[`button-${variant}`],
    size !== 'md' && styles[`button-${size}`],
    icon && styles['button-icon'],
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={classNames}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
