import slugify from 'slugify'

const trCharReplacer = (text: string): string => {
  const trMap: Record<string, string> = {
    ç: 'c',
    Ç: 'C',
    ğ: 'g',
    Ğ: 'G',
    ı: 'i',
    I: 'I',
    ö: 'o',
    Ö: 'O',
    ş: 's',
    Ş: 'S',
    ü: 'u',
    Ü: 'U',
  }
  return text.replace(/[çÇğĞıİöÖşŞüÜ]/g, (match) => trMap[match] || match)
}

export const generateSlug = (text: string, defaultSlug: string = 'tenant') => {
  const value = trCharReplacer(text).replace(/[^a-zA-Z0-9]+/g, '')
  let baseSlug = slugify(value === '' ? defaultSlug : value, {
    lower: true,
    locale: 'en',
    trim: true,
    strict: true,
    replacement: '-',
  })

  return baseSlug
}
