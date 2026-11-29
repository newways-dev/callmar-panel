import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import styles from './NotFound.module.scss'

import logo from '../../assets/images/logo.png'

export const NotFound = () => {
  const { t } = useTranslation()

  return (
    <div className={styles.notFound}>
      <img src={logo} alt='Callmar' />
      <p className={styles.code}>404</p>
      <h1>{t('Страница не найдена')}</h1>
      <Link to='/calls'>{t('Вернуться к звонкам')}</Link>
    </div>
  )
}
