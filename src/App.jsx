import { useState, useEffect } from 'react'
import axios from 'axios'
import './styles/App.css'
import PredictionForm from './components/PredictionForm'
import ResultsDisplay from './components/ResultsDisplay'
import LoadingIndicator from './components/LoadingIndicator'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

function App() {
  const [metadata, setMetadata] = useState(null)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)

  // Load metadata on mount
  useEffect(() => {
    axios.get(`${API_URL}/api/metadata`)
      .then(response => setMetadata(response.data))
      .catch(err => console.error('Error loading metadata:', err))
  }, [])

  const handlePredict = async (formData) => {
    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await axios.post(`${API_URL}/api/predict`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setResults(response.data)
    } catch (err) {
      setError(err.response?.data?.error || err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔮 Spiral Oracle Pro</h1>
        <p className="subtitle">AI-Powered A/B Test Outcome Prediction</p>
      </header>

      <main className="app-main">
        <PredictionForm 
          metadata={metadata}
          onSubmit={handlePredict}
          disabled={loading}
        />

        {loading && <LoadingIndicator />}

        {error && (
          <div className="error-message">
            <h3>Error</h3>
            <p>{error}</p>
          </div>
        )}

        {results && <ResultsDisplay results={results} />}
      </main>

      <footer className="app-footer">
        <p>Powered by Google Gemini 2.5 Flash | Built for Spiralyze</p>
      </footer>
    </div>
  )
}

export default App

