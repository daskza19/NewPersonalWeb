export type RichStyle = 'plain' | 'bold' | 'emphasis'

export interface RichSegment {
  text: string
  style: RichStyle
}

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*)/g

const toSegment = (part: string): RichSegment => {
  if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
    return { text: part.slice(2, -2), style: 'bold' }
  }
  if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
    return { text: part.slice(1, -1), style: 'emphasis' }
  }
  return { text: part, style: 'plain' }
}

export const parseRichText = (text: string): RichSegment[] =>
  text
    .split(TOKEN)
    .filter((part) => part.length > 0)
    .map(toSegment)
