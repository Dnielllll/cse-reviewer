import React from 'react'

export function parseQuestionContent(text = '') {
  if (!text) return { passage: null, prompt: '' }

  if (text.includes('【Reading Passage:') || text.includes('【Passage:') || text.includes('Question:')) {
    const parts = text.split(/\n\s*Question:\s*/i)
    if (parts.length > 1) {
      const passagePart = parts[0].trim()
      const questionPart = parts[1].trim()
      const titleMatch = passagePart.match(/【(.*?)】/)
      const title = titleMatch ? titleMatch[1] : 'Reading Selection'
      const body = passagePart.replace(/【.*?】\s*/, '').trim()
      return { passage: { title, body }, prompt: questionPart }
    }
  }

  return { passage: null, prompt: text }
}

export default function QuestionPrompt({ text, className = 'question-prompt', as: Tag = 'h2' }) {
  const { passage, prompt } = parseQuestionContent(text)

  return (
    <div className="question-display-block">
      {passage && (
        <div className="reading-passage-box">
          <div className="reading-passage-head">
            <span className="passage-icon">📖</span>
            <span className="passage-title">{passage.title}</span>
          </div>
          <p className="passage-text">{passage.body}</p>
        </div>
      )}
      <Tag className={className}>{prompt}</Tag>
    </div>
  )
}
