import { useTranslation } from '../../../app/i18n/client'
import currentLang from './currentLang'

export default function FrontLang (pageJson) {
  const lng = currentLang()

  const { t } = useTranslation(lng, pageJson)

  return t
}
