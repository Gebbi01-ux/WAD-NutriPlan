import React, {useState} from 'react'
import axios from 'axios'

export default function RecipeSearch(){
  const [q,setQ] = useState('')
  const [results,setResults] = useState([])

  async function search(e){
    e.preventDefault()
    try{
      const res = await axios.get('http://localhost:4000/api/recipes?q='+encodeURIComponent(q))
      setResults(res.data.results || res.data)
    }catch(err){
      console.error(err)
      alert('Gagal memanggil resep. Pastikan backend berjalan.')
    }
  }

  return (
    <div>
      <form onSubmit={search} style={{display:'flex',gap:8}}>
        <input className="input" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search recipes (eg. chicken, salad)" />
        <button className="button" type="submit">Search</button>
      </form>
      <div style={{marginTop:8}}>
        {results.map(r=>(
          <div key={r.id} style={{padding:8,borderBottom:'1px solid #f3f4f6'}}>
            <div style={{fontWeight:600}}>{r.title}</div>
            <div style={{fontSize:13}}>{r.summary || r.title}</div>
            <div style={{fontSize:12,marginTop:6}}>Ready in: {r.readyInMinutes || '-' } min</div>
          </div>
        ))}
      </div>
    </div>
  )
}
