import React from 'react'

export default function Calendar({plan}){
  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <strong>Weekly Nutrition & Workouts</strong>
        <div style={{fontSize:12,color:'#6b7280'}}>Auto-generated</div>
      </div>
      <div style={{marginTop:8}}>
        <div style={{fontSize:13}}>Meals</div>
        <div>
          {plan.meals.map(m=>(
            <div key={m.name} className="meal"><div>{m.name}</div><div>{m.cal} kcal</div></div>
          ))}
        </div>
      </div>

      <div style={{marginTop:10}}>
        <div style={{fontSize:13}}>7-day Workout Calendar</div>
        <div className="calendar-grid">
          {plan.workouts.map(w=>(
            <div key={w.day} className="day">
              <div style={{fontWeight:600}}>Day {w.day}</div>
              <div style={{fontSize:13}}>{w.type}</div>
              <div style={{marginTop:6}}>{w.duration_min} min</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
