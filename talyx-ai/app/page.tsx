'use client'

import { supabase } from '../lib/supabaseClient'

export default function Home() {

  const sendData = async () => {

    const { error } = await supabase
      .from('responses')
      .insert([
        {
          name: 'Ibrahim',
          department: 'L&D',
          skill_level: 'Intermediate',
          training_need: 'Leadership'
        }
      ])

    if (error) {
      alert('فيه مشكلة ❌')
      console.log(error)
    } else {
      alert('تم الإرسال 🔥')
    }
  }

  return (
    <main style={{ padding: 50 }}>
      <h1>LNA System 🚀</h1>

      <button
        onClick={sendData}
        style={{
          padding: '12px 20px',
          background: 'black',
          color: 'white',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        إرسال بيانات تجريبية
      </button>
    </main>
  )
}
