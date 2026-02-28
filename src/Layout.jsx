import { useEffect, useState } from "react"
import './Layout.css'
import Header from "./components/Header/Header"

function Layout() {
  const [data, setData] = useState([])
  const [value, setValue] = useState("")

  useEffect(() => {
    fetch("https://697c9214889a1aecfeb2dfc4.mockapi.io/students")
      .then(res => res.json())
      .then(data => setData(data)) // 🔥 MUHIM O‘ZGARISH
      .catch(err => console.error(err))
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Search text:", value)
  }

  const handleFilter = data.filter(item => {
    if (item.name.toLowerCase().includes(value.toLocaleLowerCase())) {
        return item
    }
  })

  return (
   <>
  <Header />

  <div className="container">
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search students..."
      />
      <button type="submit">Search</button>
    </form>

    <ul>
      {handleFilter.map(item => (
        <li key={item.id}>
          <img src={item.avatar} alt={item.name} />
          <h3>{item.name}</h3>
        </li>
      ))}
    </ul>
  </div>
</>
  )
}

export default Layout