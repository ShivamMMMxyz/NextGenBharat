import styles from './Avatar.module.css';

const Avatar = ({ 
  src, 
  name = '', 
  size = 'md',
  status,
  className = '' 
}) => {
  const getInitials = (name) => {
    if (!name) return '?';
    const names = name.trim().split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const classNames = [
    styles.avatar,
    styles[`avatar-${size}`],
    status && styles['avatar-status'],
    status && styles[`status-${status}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames}>
      {src ? (
        <img src={src} alt={name} />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
};

export default Avatar;
