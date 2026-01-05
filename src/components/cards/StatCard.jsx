import { motion } from 'framer-motion';
import styles from './StatCard.module.css';

const StatCard = ({ 
  icon, 
  value, 
  label, 
  trend, 
  trendValue,
  color = 'primary',
  footer,
  onClick 
}) => {
  return (
    <motion.div
      className={styles['stat-card']}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <div className={styles['stat-header']}>
        <div className={`${styles['stat-icon']} ${styles[color]}`}>
          {icon}
        </div>
        {trend && (
          <div className={`${styles['stat-trend']} ${styles[trend]}`}>
            {trend === 'up' ? '↗' : '↘'} {trendValue}
          </div>
        )}
      </div>
      
      <div className={styles['stat-body']}>
        <div className={styles['stat-value']}>{value}</div>
        <div className={styles['stat-label']}>{label}</div>
      </div>
      
      {footer && (
        <div className={styles['stat-footer']}>{footer}</div>
      )}
    </motion.div>
  );
};

export default StatCard;
