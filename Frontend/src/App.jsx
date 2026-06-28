import { useState } from 'react'
import axios from 'axios'
import './App.css'
import Markdown from "react-markdown"
import rehypeHeightLight from "rehype-highlight"
import 'highlight.js/styles/github-dark.css'

function App() {
  const [code, setCode] = useState(`function sum() {
  return 1 + 1;
}`)
  const [review, setReview] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function reviewCode() {
    setLoading(true)
    setError('')
    try {
      const response = await axios.post('http://localhost:3000/ai/get-review', { code })
      setReview(response.data?.response || response.data || 'No review returned.')
    } catch (err) {
      setReview('')
      setError(err.response?.data?.error || 'Unable to get review from backend.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      <div className="left">
        <div className="code">
          <textarea
            value={code}
            onChange={(event) => setCode(event.target.value)}
            spellCheck="false"
            style={{
              width: '100%',
              height: '100%',
              background: '#111',
              color: '#e5e5e5',
              border: 'none',
              resize: 'none',
              padding: '1.5rem',
              fontFamily: '"Fira code", "Fira Mono", monospace',
              fontSize: 16,
              outline: 'none',
            }}
          />
        </div>
        <button onClick={reviewCode} className="review" disabled={loading}>
          {loading ? 'Reviewing…' : 'Review'}
        </button>
      </div>
      <div className="right">
        {error && <div className="error">{error}</div>}
        <Markdown
        rehypePiugins = {[rehypeHeightLight]}
        >{review}</Markdown>
      </div>
    </main>
  )
}

export default App
