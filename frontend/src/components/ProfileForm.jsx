import React, {useState} from 'react'

export default function ProfileForm({onGenerate}){
  const [form, setForm] = useState({
    name:'', weight_kg:70, height_cm:170, age:30, sex:'male', activity:'moderate', goal:'maintain', preferences:'[]'
  })

  function handleChange(e){
    const {name,value} = e.target
    setForm(f=>({...f,[name]: value}))
  }

  function submit(e){
    e.preventDefault()
    // preferences parse simple CSV
    const prefs = form.preferences.split(',').map(s=>s.trim()).filter(Boolean)
    const payload = {...form, weight_kg: Number(form.weight_kg), height_cm: Number(form.height_cm), preferences: prefs}
    onGenerate(payload)
  }

  return (
    <form onSubmit={submit}>
      <h3>Tell us about you</h3>
      <div className="form-row">
        <label style={{flex:1}}>
          Name
          <input className="input" name="name" value={form.name} onChange={handleChange} />
        </label>
        <label style={{width:120}}>
          Age
          <input className="input" name="age" value={form.age} onChange={handleChange} />
        </label>
      </div>

      <div className="form-row" style={{marginTop:8}}>
        <label style={{flex:1}}>
          Weight (kg)
          <input className="input" name="weight_kg" value={form.weight_kg} onChange={handleChange} />
        </label>
        <label style={{flex:1, marginLeft:8}}>
          Height (cm)
          <input className="input" name="height_cm" value={form.height_cm} onChange={handleChange} />
        </label>
      </div>

      <div style={{marginTop:8}}>
        <label>Sex
          <select className="input" name="sex" value={form.sex} onChange={handleChange}>
            <option value="male">Male</option><option value="female">Female</option>
          </select>
        </label>
      </div>

      <div style={{marginTop:8}}>
        <label>Activity
          <select className="input" name="activity" value={form.activity} onChange={handleChange}>
            <option value="sedentary">Sedentary</option>
            <option value="light">Light</option>
            <option value="moderate">Moderate</option>
            <option value="active">Active</option>
            <option value="very">Very Active</option>
          </select>
        </label>
      </div>

      <div style={{marginTop:8}}>
        <label>Goal
          <select className="input" name="goal" value={form.goal} onChange={handleChange}>
            <option value="lose">Lose weight</option>
            <option value="maintain">Maintain</option>
            <option value="gain">Gain muscle</option>
          </select>
        </label>
      </div>

      <div style={{marginTop:8}}>
        <label>Food preferences (comma separated)
          <input className="input" name="preferences" value={form.preferences} onChange={handleChange} />
        </label>
      </div>

      <div style={{marginTop:10}}>
        <button className="button" type="submit">Generate Plan</button>
      </div>
    </form>
  )
}
