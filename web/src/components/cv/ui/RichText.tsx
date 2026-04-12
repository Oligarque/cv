import type { TextSegment } from '../model/types'

type RichTextProps = {
  segments: TextSegment[]
}

function RichText({ segments }: RichTextProps) {
  return (
    <>
      {segments.map((segment, index) => {
        const key = `${segment.kind ?? 'plain'}-${index}-${segment.text}`

        if (segment.kind === 'lang') {
          return <span key={key} className="lang">{segment.text}</span>
        }

        if (segment.kind === 'strong') {
          return <strong key={key}>{segment.text}</strong>
        }

        return <span key={key}>{segment.text}</span>
      })}
    </>
  )
}

export default RichText
