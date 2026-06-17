import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Bot, GraduationCap } from 'lucide-react'

const BOT_COMPONENTS = {
  p: ({ children }) => <p className="mb-1.5 last:mb-0 leading-relaxed">{children}</p>,
  strong: ({ children }) => <strong className="font-bold text-white">{children}</strong>,
  em: ({ children }) => <em className="italic opacity-80">{children}</em>,
  h1: ({ children }) => (
    <h1 className="text-sm font-bold mt-2 mb-1.5 pb-1 border-b border-white/20">{children}</h1>
  ),
  h2: ({ children }) => <h2 className="text-sm font-bold mt-2 mb-1">{children}</h2>,
  h3: ({ children }) => <h3 className="text-xs font-semibold mt-1.5 mb-0.5">{children}</h3>,
  ul: ({ children }) => (
    <ul className="list-disc list-inside space-y-0.5 my-1.5 ml-1">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside space-y-0.5 my-1.5 ml-1">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed text-white/90">{children}</li>,
  pre: ({ children }) => (
    <pre
      className="rounded-lg p-3 text-xs font-mono overflow-x-auto my-2"
      style={{ background: 'rgba(0,0,0,0.3)' }}
    >
      {children}
    </pre>
  ),
  code: ({ children, className }) => {
    if (className) {
      return <code className={className}>{children}</code>
    }
    return (
      <code
        className="px-1.5 py-0.5 rounded text-xs font-mono"
        style={{ background: 'rgba(0,0,0,0.3)' }}
      >
        {children}
      </code>
    )
  },
  table: ({ children }) => (
    <div className="overflow-x-auto my-2 rounded-lg" style={{ background: 'rgba(0,0,0,0.2)' }}>
      <table className="text-xs border-collapse min-w-full">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead style={{ background: 'rgba(0,0,0,0.25)' }}>{children}</thead>
  ),
  tr: ({ children }) => <tr className="border-b border-white/5">{children}</tr>,
  th: ({ children }) => (
    <th className="px-3 py-2 text-left font-bold text-white/80 text-[11px] whitespace-nowrap">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-3 py-1.5 text-white/70 text-[11px]">{children}</td>
  ),
  blockquote: ({ children }) => (
    <blockquote
      className="border-l-2 pl-3 italic my-2 opacity-70"
      style={{ borderColor: '#C9A030' }}
    >
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-2 border-white/10" />,
}

export default function MessageBubble({ message, isTeacher, formatTime }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isUser && (
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mb-0.5"
          style={{ background: '#C9A030' }}
        >
          {isTeacher ? (
            <GraduationCap size={13} className="text-[#0D1B3E]" />
          ) : (
            <Bot size={13} className="text-[#0D1B3E]" />
          )}
        </div>
      )}

      <div
        className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm ${
          isUser ? 'rounded-br-sm' : 'rounded-bl-sm'
        }`}
        style={
          isUser
            ? { background: '#C9A030', color: '#0D1B3E' }
            : { background: '#1E3A6E', color: 'rgba(255,255,255,0.92)' }
        }
      >
        {isUser ? (
          <p className="leading-relaxed font-medium">{message.content}</p>
        ) : (
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={BOT_COMPONENTS}>
            {message.content}
          </ReactMarkdown>
        )}
        <p
          className={`text-[10px] mt-1.5 select-none ${
            isUser ? 'text-right text-[#0D1B3E]/40' : 'text-white/25'
          }`}
        >
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  )
}
