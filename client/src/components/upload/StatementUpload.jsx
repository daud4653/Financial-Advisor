import { useState } from 'react'
import { uploadStatement } from '../../api/transactionApi'

const StatementUpload = () => {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
    setMessage('')
  }

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a file')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      const result = await uploadStatement(file)
      setMessage(`Success! ${result.transactionsCount} transactions imported.`)
      setFile(null)
    } catch (error) {
      setMessage(error.response?.data?.message || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '2rem', background: '#fff', borderRadius: '8px', maxWidth: '500px' }}>
      <h2>Upload Bank Statement</h2>
      <p>Supported formats: PDF, CSV, Excel</p>
      
      <input
        type="file"
        accept=".pdf,.csv,.xlsx,.xls"
        onChange={handleFileChange}
        style={{ margin: '1rem 0' }}
      />
      
      <button
        onClick={handleUpload}
        disabled={loading || !file}
        style={{
          padding: '0.5rem 1rem',
          background: '#3498db',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? 'Uploading...' : 'Upload'}
      </button>

      {message && (
        <p style={{ marginTop: '1rem', color: message.includes('Success') ? 'green' : 'red' }}>
          {message}
        </p>
      )}
    </div>
  )
}

export default StatementUpload

