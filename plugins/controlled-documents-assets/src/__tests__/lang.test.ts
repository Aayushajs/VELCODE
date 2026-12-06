import { makeLocalesTest } from '@velcode/platform'

it(
  'Locales are equale',
  makeLocalesTest((lang) => import(`../../lang/${lang}.json`), ['pt', 'pt-br'])
)
