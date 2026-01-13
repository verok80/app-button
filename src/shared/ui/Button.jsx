import { getStyle } from '../lib/getStyle/getStyle';

import styles from './Button.module.scss';
import { Ellipsis } from 'lucide-react';

export const Button = (props) => {
   
    const {
  className,
  children,
  color = 'primary', //'secondary', 'outline', 'transparent', 'disabled'
  circle ,
  icon,
  cta,
  loading,
  type = 'button',
  ...otherProps
} = props;


  const additional = [
    className,
    styles[color],

  ]

  const mode = {
    [styles.circle]: circle,
    [styles.cta]: cta,
   
  };

  return (
    <button
    className={getStyle(styles.button, mode, additional)}
       {...otherProps}>
        {loading ?  <Ellipsis className={styles.loader}/> : icon ?? children}
      {!cta  && !circle && <div className={styles.underline}/>}
  
      </button>
    
 );
};