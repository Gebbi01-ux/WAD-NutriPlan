import React, {useState, useEffect} from 'react'
import axios from 'axios'

export default function Forum(){
  const [posts, setPosts] = useState([])
  const [text, setText] = useState('')

  useEffect(()=>{ fetchPosts() },[])

  async function fetchPosts(){
    try{
      const res = await axios.get('http://localhost:4000/api/forum')
      setPosts(res.data.posts || [])
    }catch(err){ console.error(err) }
  }

  async function submit(e){
    e.preventDefault()
    try{
      await axios.post('http://localhost:4000/api/forum', {content:text})
      setText('')
      fetchPosts()
    }catch(err){ console.error(err) }
  }

  return (
    <div>
      <form onSubmit={submit}>
        <textarea className="input" rows={3} value={text} onChange={e=>setText(e.target.value)} />
        <div style={{marginTop:8}}>
          <button className="button" type="submit">Post</button>
        </div>
      </form>

      <div style={{marginTop:10}}>
        {posts.map(p=>(
          <div key={p.id} className="forum-post">
            <div style={{fontSize:13}}>{p.content}</div>
            <div style={{fontSize:12,color:'#6b7280'}}>{new Date(p.created_at).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
