function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48)
}

function isAllCapsTitle(text) {
  const line = text.split('\n')[0].trim()
  return line.length > 3 && line.length < 120 && line === line.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(line)
}

function isSectionHeading(text) {
  return /^\d+(\.\d+)*\.\s+/.test(text) || (isAllCapsTitle(text) && text.length < 90)
}

function isSubheading(text) {
  if (text.length > 140) return false
  if (text.endsWith(':')) return true
  if (text.startsWith('¿') && text.endsWith('?')) return true
  return false
}

function isListBlock(lines) {
  if (lines.length < 2) return false
  const shortLines = lines.filter((line) => line.trim().length > 0 && line.trim().length < 220)
  return shortLines.length === lines.length && lines.length >= 2
}

export function parseLegalContent(raw) {
  if (!raw) return []

  const blocks = raw.replace(/\r\n/g, '\n').trim().split(/\n\n+/)
  const sections = []
  let skippedTitle = false

  blocks.forEach((block, blockIndex) => {
    const text = block.trim()
    if (!text) return

    if (!skippedTitle && isAllCapsTitle(text) && !/^\d/.test(text)) {
      skippedTitle = true
      return
    }

    const lines = text.split('\n').map((line) => line.trim()).filter(Boolean)

    if (lines.length === 1) {
      const line = lines[0]
      let type = 'paragraph'

      if (isSectionHeading(line)) type = 'section'
      else if (isSubheading(line)) type = 'subheading'

      sections.push({
        id: `${slugify(line)}-${blockIndex}`,
        type,
        text: line,
      })
      return
    }

    if (isListBlock(lines)) {
      sections.push({
        id: `list-${blockIndex}`,
        type: 'list',
        items: lines,
      })
      return
    }

    sections.push({
      id: `paragraph-${blockIndex}`,
      type: 'paragraph',
      text,
    })
  })

  return sections
}

export function getTableOfContents(sections) {
  return sections
    .filter((section) => section.type === 'section' || section.type === 'subheading')
    .map((section) => ({
      id: section.id,
      label: section.text.replace(/:$/, ''),
      level: section.type === 'section' ? 1 : 2,
    }))
}
