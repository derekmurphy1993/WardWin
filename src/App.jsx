import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const DEFAULT_CENTER = [41.8781, -87.6298]

export default function App() {
  const mapRef = useRef(null)

  useEffect(() => {
    if (!mapRef.current) return

    const map = L.map(mapRef.current, {
      center: DEFAULT_CENTER,
      zoom: 12,
      zoomControl: true,
      scrollWheelZoom: true,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)

    L.marker(DEFAULT_CENTER)
      .addTo(map)
      .bindPopup('Chicago')
      .openPopup()

    return () => {
      map.remove()
    }
  }, [])

  return (
    <main className="app-shell">
      <section className="map-panel" aria-label="OpenStreetMap Leaflet demo">
        <div ref={mapRef} className="map-canvas" />
      </section>

      <aside className="details-panel">
        <p className="eyebrow">WardWin</p>
        <h2>Leaflet map starter</h2>
        <p>
          A basic Vite React app with a full-page Leaflet map using OpenStreetMap
          tiles, centered on Chicago and ready for markers, search, or
          geolocation.
        </p>
      </aside>
    </main>
  )
}
