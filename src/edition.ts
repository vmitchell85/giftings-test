import { ADULT, KIDS } from './data/editions'

// kids/index.html sets <html data-edition="kids">; every other page is the adult version.
export const edition = document.documentElement.dataset.edition === 'kids' ? KIDS : ADULT
