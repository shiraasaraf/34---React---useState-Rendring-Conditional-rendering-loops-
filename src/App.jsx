import { useState } from 'react'
import './App.css'

const initialFlavors = [
  { name: 'Vanilla', isSoldOut: false, scoopsSelected: 0 },
  { name: 'Chocolate', isSoldOut: false, scoopsSelected: 0 },
  { name: 'Strawberry', isSoldOut: true, scoopsSelected: 0 },
  { name: 'Pistachio', isSoldOut: false, scoopsSelected: 0 },
]


export default function App() {

  const [flavors, setFlavors] = useState(initialFlavors)
  const [scoopLimit] = useState(5)
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false)


  const totalScoops = flavors.reduce(
    (total, flavor) => total + flavor.scoopsSelected,
    0
  )

  const price = totalScoops * 5
  const limitReached = totalScoops >= scoopLimit


  function addScoop(flavorName) {
    if (limitReached) return
  
    setFlavors(previousFlavors =>
      previousFlavors.map(flavor => {
        if (flavor.name !== flavorName || flavor.isSoldOut) {
          return flavor
        }
  
        return {
          ...flavor,
          scoopsSelected: flavor.scoopsSelected + 1,
        }
      })
    )
  }



  function removeScoop(flavorName) {
    setFlavors(previousFlavors =>
      previousFlavors.map(flavor => {
        if (
          flavor.name !== flavorName ||
          flavor.isSoldOut ||
          flavor.scoopsSelected === 0
        ) {
          return flavor
        }
  
        return {
          ...flavor,
          scoopsSelected: flavor.scoopsSelected - 1,
        }
      })
    )
  }



  const visibleFlavors = showOnlyAvailable
  ? flavors.filter(flavor => !flavor.isSoldOut)
  : flavors


  return (
    < main className="kiosk">

<    h1>Ice-Cream Kiosk</h1>

      <label>
  <input
    type="checkbox"
    checked={showOnlyAvailable}
    onChange={event => setShowOnlyAvailable(event.target.checked)}
    />
      Show only available
    </label>




    {limitReached && <p className="notice">Scoop limit reached</p>}

    {showOnlyAvailable && visibleFlavors.length === 0 && (
      <p className="notice">No flavors to show</p>
    )}

    <section className="flavor-grid">
      {visibleFlavors.map(flavor => (
        <article key={flavor.name}   className={
          flavor.isSoldOut
            ? 'flavor-card flavor-card--sold-out'
            : 'flavor-card'
        }>
          

          <button
          type="button"
          disabled={flavor.isSoldOut || flavor.scoopsSelected === 0}
          onClick={() => removeScoop(flavor.name)}
        >
          −
        </button>

        <button
          type="button"
          disabled={flavor.isSoldOut || limitReached}
          onClick={() => addScoop(flavor.name)}
        >
          +
        </button>

        <h2>{flavor.name}</h2>
        {flavor.isSoldOut && <span className="badge">Sold Out</span>}
        <p>כדורים שנבחרו: {flavor.scoopsSelected}</p>
          
        </article>
      ))}
    </section>

    <section>
    <h2>Order Summary</h2>
    <p>Total scoops: {totalScoops}</p>
    <p>Price: ₪{price}</p>
    {totalScoops === 0 && <p>Your order is empty</p>}
    </section>

    </main>
  )

}

