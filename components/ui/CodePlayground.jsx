'use client'

import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { FiPlay, FiRefreshCw, FiTerminal, FiCode } from 'react-icons/fi'

export default function CodePlayground({ title, language = 'c', initialCode }) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [statusText, setStatusText] = useState('')
  const [isRunning, setIsRunning] = useState(false)

  const handleRun = async () => {
    setIsRunning(true)
    setOutput('')
    setError('')
    setStatusText('Sending to compiler...')

    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source_code: code, language })
      })
      
      const data = await res.json()
      
      if (!res.ok) {
        throw new Error(data.error || 'Execution failed')
      }

      setOutput(data.stdout || '')
      setError(data.stderr || '')
      setStatusText(data.status || 'Finished')
    } catch (err) {
      setError(err.message)
      setStatusText('Error')
    } finally {
      setIsRunning(false)
    }
  }

  const handleReset = () => {
    setCode(initialCode)
    setOutput('')
    setError('')
    setStatusText('')
  }

  const statusCls =
    statusText === 'Accepted' ? 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20' :
    statusText === 'Error' ? 'bg-red-500/10 text-red-400 ring-red-500/20' :
    'bg-amber-500/10 text-amber-400 ring-amber-500/20'

  return (
    <div className="not-prose my-8 flex flex-col overflow-hidden rounded-xl border border-ink-800 bg-ink-950 font-sans shadow-card">

      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-ink-800 bg-ink-950 px-3 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-ink-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-700" />
          </div>
          <FiCode className="ml-1 h-3.5 w-3.5 shrink-0 text-ink-400" />
          <h4 className="truncate text-[13px] font-medium text-ink-200">{title}</h4>
          <span className="shrink-0 rounded-md border border-ink-700 bg-ink-900 px-1.5 py-0.5 font-mono text-[11px] uppercase text-ink-400">
            {language}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleReset}
            disabled={isRunning || code === initialCode}
            className="flex h-8 w-8 items-center justify-center rounded-md text-ink-400 transition-colors hover:bg-ink-800 hover:text-white disabled:pointer-events-none disabled:opacity-40"
            title="Reset to default code"
            aria-label="Reset to default code"
          >
            <FiRefreshCw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleRun}
            disabled={isRunning}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary-600 px-3 text-[13px] font-semibold text-white transition-colors hover:bg-primary-500 disabled:opacity-60"
          >
            {isRunning ? (
              <FiRefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <FiPlay className="h-3.5 w-3.5" />
            )}
            {isRunning ? 'Compiling...' : 'Run'}
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="h-[300px] w-full border-b border-ink-800">
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(val) => setCode(val)}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          }}
        />
      </div>

      {/* Terminal Output */}
      <div className="max-h-[300px] min-h-[150px] overflow-y-auto bg-ink-950 font-mono text-[13px]">
        <div className="sticky top-0 flex items-center justify-between border-b border-ink-800 bg-ink-950 px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-ink-400 select-none">
          <div className="flex items-center gap-2">
            <FiTerminal className="h-3.5 w-3.5" /> Output
          </div>
          {statusText && !isRunning && (
            <span className={`rounded-md px-1.5 py-0.5 text-[10px] normal-case ring-1 ring-inset ${statusCls}`}>
              {statusText}
            </span>
          )}
        </div>

        <div className="px-4 py-3">
          {!output && !error && !isRunning && (
            <div className="text-ink-500">
              <span className="text-ink-600">$</span> Press <span className="text-ink-300">Run</span> to compile and see the output here.
            </div>
          )}

          {isRunning && (
            <div className="flex items-center gap-2 text-ink-300">
              <FiRefreshCw className="h-3.5 w-3.5 animate-spin" /> Compiling code on Judge0...
            </div>
          )}

          {!isRunning && output && (
            <pre className="whitespace-pre-wrap font-mono text-emerald-400">{output}</pre>
          )}

          {!isRunning && error && (
            <pre className="mt-2 whitespace-pre-wrap font-mono text-red-400">{error}</pre>
          )}
        </div>
      </div>
    </div>
  )
}
