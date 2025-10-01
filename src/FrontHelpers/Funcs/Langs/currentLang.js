import { useTranslation } from 'react-i18next'

export default function currentLang () {
  const { i18n } = useTranslation()
  const lng = i18n.language

  return lng
}
