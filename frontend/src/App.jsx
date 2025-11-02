import React, {useState} from 'react'
import axios from 'axios'
import ProfileForm from './components/ProfileForm'
import Calendar from './components/Calendar'
import RecipeSearch from './components/RecipeSearch'
import Forum from './components/Forum'

export default function App(){
  const [plan, setPlan] = useState(null)
  const [user, setUser] = useState(null)

  async function handleGenerate(data){
    setUser(data)
    // send to backend
    try{
      const res = await axios.post('http://localhost:4000/api/generate-plan', data)
      setPlan(res.data.plan)
    }catch(err){
      console.error(err)
      alert('Tidak dapat menghubungi backend. Pastikan backend berjalan di port 4000.')
    }
  }

  return (
    <div className="container">
      <header className="header">
        <div className="logo">NP</div>
        <div>
          <h1>NutriPlan</h1>
          <div style={{color:'#374151'}}>Personalized Meal & Fitness Planner</div>
        </div>
      </header>

      <div className="grid">
        <div>
          <div className="card">
            <ProfileForm onGenerate={handleGenerate} />
          </div>

          <div className="card" style={{marginTop:12}}>
            <h3>Weekly Plan</h3>
            {plan ? <Calendar plan={plan} /> : <div>Generate plan untuk melihat kalender mingguan.</div>}
          </div>

          <div className="card" style={{marginTop:12}}>
            <h3>Recipe Explorer</h3>
            <RecipeSearch />
          </div>

        </div>

        <div>
          <div className="card">
            <h3>Community Forum</h3>
            <Forum />
          </div>

          <div className="card" style={{marginTop:12}}>
            <h3>Quick Summary</h3>
            {plan ? (
              <div>
                <div>Target kalori: <strong>{plan.calories}</strong></div>
                <div style={{marginTop:8}}>
                  {plan.meals.map(m=> <div key={m.name} className="meal"><div>{m.name}</div><div>{m.cal} kcal</div></div>)}
                </div>
              </div>
            ) : <div>Belum ada rencana.</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
