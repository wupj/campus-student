import { useState } from 'react'

const useLocale = () => {
  const [locale, setLocale] = useState('zhCN')

  const switchLocale = () => {
    setLocale(locale === 'zhCN' ? 'enUS' : 'zhCN')
  }

  return {
    locale,
    switchLocale,
  }
}

export default useLocale
