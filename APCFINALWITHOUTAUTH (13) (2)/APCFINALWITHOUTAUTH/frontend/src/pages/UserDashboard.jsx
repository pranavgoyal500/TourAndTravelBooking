import { useEffect, useState } from 'react'
import { UserAPI } from '../services/api.js'
import { clearAuth, getUserId } from '../services/auth.js'
import { BookingService } from '../services/bookingService.js'
import Modal from '../components/Modal.jsx'

export default function UserDashboard() {
  const [buses, setBuses] = useState([])
  const [flights, setFlights] = useState([])
  const [hotels, setHotels] = useState([])
  const [bookings, setBookings] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ bookingType:'HOTEL', bookingReferenceId:'', numberOfRooms:1, numberOfSeats:1 })
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    UserAPI.getBuses().then(r=>setBuses(Array.isArray(r.data)?r.data:[])).catch((e)=>{ if (e?.response?.status===401) clearAuth(); setBuses([]) })
    UserAPI.getFlights().then(r=>setFlights(Array.isArray(r.data)?r.data:[])).catch((e)=>{ if (e?.response?.status===401) clearAuth(); setFlights([]) })
    UserAPI.getHotels().then(r=>setHotels(Array.isArray(r.data)?r.data:[])).catch((e)=>{ if (e?.response?.status===401) clearAuth(); setHotels([]) })
    const uid = getUserId()
    if (uid && String(uid).trim() !== '') {
      BookingService.listByUser(uid).then(r=>setBookings(Array.isArray(r.data)?r.data:[])).catch(()=>setBookings([]))
    } else {
      setBookings([])
    }
  }, [])

  // Helper function to get sample images
  const getSampleImage = (type, id) => {
    const images = {
      hotel: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=200&fit=crop'
      ],
      flight: [
        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=300&h=200&fit=crop'
      ],
      bus: [
        'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&h=200&fit=crop'
      ]
    }
    const typeImages = images[type.toLowerCase()] || images.hotel
    return typeImages[id % typeImages.length]
  }

  const createBooking = async (e) => {
    e.preventDefault()
    const payload = { ...form, userId: Number(getUserId()), bookingReferenceId: Number(form.bookingReferenceId), numberOfRooms: Number(form.numberOfRooms), numberOfSeats: Number(form.numberOfSeats) }
    await BookingService.create(payload)
    const r = await BookingService.listByUser(getUserId())
    setBookings(r.data)
    setShowModal(false)
    setSelectedItem(null)
  }

  const openBookingModal = (item, type) => {
    setSelectedItem(item)
    setForm({ 
      bookingType: type.toUpperCase(), 
      bookingReferenceId: item.id, 
      numberOfRooms: 1, 
      numberOfSeats: 1 
    })
    setShowModal(true)
  }

  const removeBooking = async (id) => {
    await BookingService.remove(id)
    const r = await BookingService.listByUser(getUserId())
    setBookings(r.data)
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>User Dashboard</h2>
      
      {/* Enhanced Bookings Section */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h3>Your Bookings</h3>
        <button onClick={()=>setShowModal(true)}>+ New Booking</button>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px', marginTop: '16px'}}>
        {bookings.map(b => {
          const item = [...hotels, ...flights, ...buses].find(i => i.id === b.bookingReferenceId)
          return (
            <div key={b.id} className="booking-card" style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '16px',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px'}}>
                <div>
                  <h4 style={{margin: '0 0 8px 0', color: '#333'}}>Booking #{b.id}</h4>
                  <p style={{margin: '0', color: '#666', fontSize: '14px'}}>Type: {b.bookingType}</p>
                </div>
                <button onClick={()=>removeBooking(b.id)} style={{
                  background: '#ff4757',
                  color: 'white',
                  border: 'none',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}>Delete</button>
              </div>
              
              {item && (
                <div style={{marginBottom: '12px'}}>
                  <img 
                    src={getSampleImage(b.bookingType.toLowerCase(), item.id)} 
                    alt={item.name || item.airline || item.operator}
                    className="service-image"
                    style={{width: '100%', height: '120px', objectFit: 'cover', borderRadius: '4px'}}
                  />
                  <h5 style={{margin: '8px 0 4px 0'}}>{item.name || item.airline || item.operator}</h5>
                  <p style={{margin: '0', color: '#666', fontSize: '14px'}}>
                    {b.bookingType === 'HOTEL' ? item.location : `${item.source} → ${item.destination}`}
                  </p>
                </div>
              )}
              
              <div style={{fontSize: '14px', color: '#555'}}>
                <p style={{margin: '4px 0'}}>Reference ID: {b.bookingReferenceId}</p>
                {b.bookingType === 'HOTEL' ? (
                  <p style={{margin: '4px 0'}}>Rooms: {b.numberOfRooms}</p>
                ) : (
                  <p style={{margin: '4px 0'}}>Seats: {b.numberOfSeats}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Available Services in Card Format */}
      <section className="card" style={{marginTop:32}}>
        <h3>Available Hotels</h3>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px', marginTop: '16px'}}>
          {hotels.map(h => (
            <div key={h.id} className="service-card" style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <img 
                src={getSampleImage('hotel', h.id)} 
                alt={h.name}
                className="service-image"
                style={{width: '100%', height: '160px', objectFit: 'cover'}}
              />
              <div style={{padding: '16px'}}>
                <h4 style={{margin: '0 0 8px 0', color: '#333'}}>{h.name}</h4>
                <p style={{margin: '0 0 8px 0', color: '#666'}}>📍 {h.location}</p>
                <p style={{margin: '0 0 12px 0', color: '#555'}}>Available Rooms: {h.availableRooms}</p>
                <button 
                  onClick={() => openBookingModal(h, 'hotel')}
                  className="book-button"
                  style={{
                    width: '100%',
                    background: '#007bff',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Book Hotel
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card" style={{marginTop:16}}>
        <h3>Available Flights</h3>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px', marginTop: '16px'}}>
          {flights.map(f => (
            <div key={f.id} className="service-card" style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <img 
                src={getSampleImage('flight', f.id)} 
                alt={f.airline}
                className="service-image"
                style={{width: '100%', height: '160px', objectFit: 'cover'}}
              />
              <div style={{padding: '16px'}}>
                <h4 style={{margin: '0 0 8px 0', color: '#333'}}>{f.airline}</h4>
                <p style={{margin: '0 0 8px 0', color: '#666'}}>✈️ {f.source} → {f.destination}</p>
                <p style={{margin: '0 0 4px 0', color: '#555', fontSize: '14px'}}>Departure: {f.departureTime}</p>
                <p style={{margin: '0 0 12px 0', color: '#555', fontSize: '14px'}}>Arrival: {f.arrivalTime}</p>
                <p style={{margin: '0 0 12px 0', color: '#555', fontSize: '14px'}}>Available Seats: {f.seatsAvailable}</p>
                <button 
                  onClick={() => openBookingModal(f, 'flight')}
                  className="book-button"
                  style={{
                    width: '100%',
                    background: '#28a745',
                    color: 'white',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Book Flight
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="card" style={{marginTop:16}}>
        <h3>Available Buses</h3>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px', marginTop: '16px'}}>
          {buses.map(b => (
            <div key={b.id} className="service-card" style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <img 
                src={getSampleImage('bus', b.id)} 
                alt={b.operator}
                className="service-image"
                style={{width: '100%', height: '160px', objectFit: 'cover'}}
              />
              <div style={{padding: '16px'}}>
                <h4 style={{margin: '0 0 8px 0', color: '#333'}}>{b.operator}</h4>
                <p style={{margin: '0 0 8px 0', color: '#666'}}>🚌 {b.source} → {b.destination}</p>
                <p style={{margin: '0 0 4px 0', color: '#555', fontSize: '14px'}}>Departure: {b.departureTime}</p>
                <p style={{margin: '0 0 12px 0', color: '#555', fontSize: '14px'}}>Arrival: {b.arrivalTime}</p>
                <p style={{margin: '0 0 12px 0', color: '#555', fontSize: '14px'}}>Available Seats: {b.seatsAvailable}</p>
                <button 
                  onClick={() => openBookingModal(b, 'bus')}
                  className="book-button"
                  style={{
                    width: '100%',
                    background: '#ffc107',
                    color: '#333',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Book Bus
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Modal open={showModal} title={`Create Booking - ${selectedItem ? (selectedItem.name || selectedItem.airline || selectedItem.operator) : 'Manual'}`} onClose={()=>{setShowModal(false); setSelectedItem(null)}}>
        <form className="form" onSubmit={createBooking}>
          {!selectedItem && (
            <select value={form.bookingType} onChange={e=>setForm({...form, bookingType:e.target.value})}>
              <option>HOTEL</option>
              <option>FLIGHT</option>
              <option>BUS</option>
            </select>
          )}
          {!selectedItem && (
            <input placeholder="Reference ID" value={form.bookingReferenceId} onChange={e=>setForm({...form, bookingReferenceId:e.target.value})} />
          )}
          {selectedItem && (
            <div style={{padding: '12px', backgroundColor: '#f8f9fa', borderRadius: '4px', marginBottom: '16px'}}>
              <p style={{margin: '0 0 8px 0', fontWeight: 'bold'}}>Selected Item:</p>
              <p style={{margin: '0'}}>{selectedItem.name || selectedItem.airline || selectedItem.operator}</p>
              <p style={{margin: '0', fontSize: '14px', color: '#666'}}>
                {form.bookingType === 'HOTEL' ? selectedItem.location : `${selectedItem.source} → ${selectedItem.destination}`}
              </p>
            </div>
          )}
          {form.bookingType==='HOTEL' && (
            <input placeholder="Number of Rooms" type="number" min="1" value={form.numberOfRooms} onChange={e=>setForm({...form, numberOfRooms:e.target.value})} />
          )}
          {form.bookingType!=='HOTEL' && (
            <input placeholder="Number of Seats" type="number" min="1" value={form.numberOfSeats} onChange={e=>setForm({...form, numberOfSeats:e.target.value})} />
          )}
          <button type="submit">Create Booking</button>
        </form>
      </Modal>
    </div>
  )
}


