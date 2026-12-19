export function trimText(value: unknown) {
  if (typeof value !== 'string' || value.includes('\0')) return ''
  return value.trim()
}

export function validText(value: string, maxLength: number) {
  return value.length > 0 && Array.from(value).length <= maxLength
}
