import { useState } from 'react'





export default function ContactForm() {
    const [form, setForm] = useState({ name: '', email: '' })
  
    function handleChange(event) {
      const { name, value } = event.target
      setForm(previous => ({ ...previous, [name]: value }))
    }
  
    function handleSubmit(event) {
      event.preventDefault()
      console.log(form)
    }
  
    return (
      <form onSubmit={handleSubmit}>
        <label>
          שם
          <input name="name" value={form.name} onChange={handleChange} />
        </label>
  
        <label>
          אימייל
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </label>
  
        <button type="submit">שליחה</button>
      </form>
    )
  }