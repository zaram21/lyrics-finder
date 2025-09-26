import axios from 'axios'
import React, { useState } from 'react'

function App() {
  const [word, setWord] = useState("")
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchWordData = async () => {
    if(!word.trim()) return
    setLoading(true)
    setError(null)

    const englishRegex = /^[A-Za-z\s]+$/;
      if (!englishRegex.test(word)) {
      setError("Please enter only English letters.");
      setData(null);
      return;
  }

    try{
      const res = await axios.get(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
      setData(res.data[0])
    }catch(err){
      setError(err.response?.data?.message || "Word not found")
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto py-10 px-4" >
      <h1 className='text-3xl font-bold text-center mb-6'>Dictionary</h1>
      <div className='flex gap-2 mb-6'>
        <input type="text" value={word} onChange={(e) => setWord(e.target.value)} onKeyPress={(e) => e.key === "Enter" && fetchWordData} className='flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500' />
        <button onClick={fetchWordData} className='px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition'>Search</button>
      </div>

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {data && (
        <div className='bg-white shadow-md rounded-lg p-4'>
          <h2 className='text-2xl font-semibold capitalize'>{data.word}</h2>
          {data.phonetics[0]?.audio && (
            <audio controls src={data.phonetics[0].audio} className="mt-2"></audio>
          )}
          {data.meanings.map((m, i) => (
            <div key={i} className="mt-4">
              <h4 className='text-lg font-bold text-indigo-600'>{m.partOfSpeech}</h4>
              <ul className='list-disc list-inside'>
                {m.definitions.map((def, index) => (
                  <li key={index} className="text-gray-700">{def.definition}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App