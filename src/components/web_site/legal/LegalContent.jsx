import { parseLegalContent } from '../../../utils/parseLegalContent'

function linkify(text) {
  const urlPattern = /(https?:\/\/[^\s]+)/g
  const parts = text.split(urlPattern)

  return parts.map((part, index) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={`${part}-${index}`} href={part} target="_blank" rel="noopener noreferrer">
          {part}
        </a>
      )
    }
    return <span key={`text-${index}`}>{part}</span>
  })
}

export default function LegalContent({ content }) {
  const sections = parseLegalContent(content)

  return (
    <div className="legal-content">
      {sections.map((section) => {
        if (section.type === 'section') {
          return (
            <h2 key={section.id} id={section.id} className="legal-content-section">
              {section.text}
            </h2>
          )
        }

        if (section.type === 'subheading') {
          return (
            <h3 key={section.id} id={section.id} className="legal-content-subheading">
              {section.text}
            </h3>
          )
        }

        if (section.type === 'list') {
          return (
            <ul key={section.id} className="legal-content-list">
              {section.items.map((item) => (
                <li key={item}>{linkify(item)}</li>
              ))}
            </ul>
          )
        }

        return (
          <p key={section.id} className="legal-content-paragraph">
            {linkify(section.text)}
          </p>
        )
      })}
    </div>
  )
}
