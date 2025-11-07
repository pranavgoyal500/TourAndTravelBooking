import { useEffect, useMemo, useState } from 'react'
import { BookingService } from '../services/bookingService.js'
import { UserAPI } from '../services/api.js'
import { getUserId } from '../services/auth.js'
import Modal from '../components/Modal.jsx'

export default function Bookings() {
  const userId = getUserId()
  const [bookings, setBookings] = useState([])
  const [buses, setBuses] = useState([])
  const [flights, setFlights] = useState([])
  const [hotels, setHotels] = useState([])
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [form, setForm] = useState({ bookingType:'HOTEL', bookingReferenceId:'', numberOfRooms:1, numberOfSeats:1 })

  const entitiesByType = useMemo(()=>({
    HOTEL: hotels,
    FLIGHT: flights,
    BUS: buses
  }), [hotels, flights, buses])

  const findEntity = (type, id) => (entitiesByType[type]||[]).find(e => String(e.id) === String(id))

  const load = async () => {
    const uid = getUserId()
    const [bk, bu, fl, ho] = await Promise.all([
      BookingService.listByUser(uid).then(r=>Array.isArray(r.data)?r.data:[]).catch(()=>[]),
      UserAPI.getBuses().then(r=>Array.isArray(r.data)?r.data:[]).catch(()=>[]),
      UserAPI.getFlights().then(r=>Array.isArray(r.data)?r.data:[]).catch(()=>[]),
      UserAPI.getHotels().then(r=>Array.isArray(r.data)?r.data:[]).catch(()=>[])
    ])
    setBookings(bk); setBuses(bu); setFlights(fl); setHotels(ho)
  }

  useEffect(()=>{ load() }, [])

  const openCreate = () => { setEditing(null); setForm({ bookingType:'HOTEL', bookingReferenceId:'', numberOfRooms:1, numberOfSeats:1 }); setError(''); setMsg(''); setOpen(true) }
  const openEdit = (b) => { setEditing(b); setForm({ ...b }); setError(''); setMsg(''); setOpen(true) }

  const validateAvailability = () => {
    const { bookingType, bookingReferenceId, numberOfRooms=0, numberOfSeats=0 } = form
    const entity = findEntity(bookingType, bookingReferenceId)
    if (!entity) return { ok:false, message:'Please select a valid reference' }
    if (bookingType === 'HOTEL') {
      const available = Number(entity.availableRooms || 0)
      if (Number(numberOfRooms) > available) return { ok:false, message:`Only ${available} rooms available` }
    } else {
      const available = Number(entity.seatsAvailable || 0)
      if (Number(numberOfSeats) > available) return { ok:false, message:`Only ${available} seats available` }
    }
    return { ok:true }
  }

  const save = async (e) => {
    e.preventDefault(); setError(''); setMsg('')
    const check = validateAvailability()
    if (!check.ok) { setError(check.message); return }
    const payload = {
      userId: Number(userId),
      bookingType: form.bookingType,
      bookingReferenceId: Number(form.bookingReferenceId),
      numberOfRooms: Number(form.numberOfRooms||0),
      numberOfSeats: Number(form.numberOfSeats||0)
    }
    if (editing) await BookingService.update(editing.id, payload)
    else await BookingService.create(payload)
    await load(); setMsg('Saved successfully'); setOpen(false)
  }

  const remove = async (id) => {
    if (!confirm('Delete this booking?')) return
    await BookingService.remove(id)
    await load()
  }

  const refOptions = () => {
    const list = entitiesByType[form.bookingType] || []
    return list.map(e => ({ value: e.id, label: (e.name||e.airline||e.operator||'') + ` (#${e.id})` }))
  }

  return (
    <div className="card">
      <h2 style={{marginTop:0}}>Bookings</h2>
      <div className="toolbar">
        <p className="muted">View and manage all your bookings</p>
        <button className="btn-primary" onClick={openCreate}>+ New Booking</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Reference</th>
            <th>Rooms</th>
            <th>Seats</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.bookingType}</td>
              <td>{b.bookingReferenceId}</td>
              <td>{b.numberOfRooms||0}</td>
              <td>{b.numberOfSeats||0}</td>
              <td className="table-actions">
                <button onClick={()=>openEdit(b)}>Edit</button>
                <button onClick={()=>remove(b.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal open={open} title={(editing?'Edit':'New')+ ' Booking'} onClose={()=>setOpen(false)}>
        <form className="form" onSubmit={save}>
          <label>Type</label>
          <select value={form.bookingType} onChange={e=>setForm({...form, bookingType:e.target.value, bookingReferenceId:''})}>
            <option>HOTEL</option>
            <option>FLIGHT</option>
            <option>BUS</option>
          </select>

          <label>Reference</label>
          <select value={form.bookingReferenceId} onChange={e=>setForm({...form, bookingReferenceId:e.target.value})}>
            <option value="">Select...</option>
            {refOptions().map(o=> <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          {form.bookingType==='HOTEL' && (
            <>
              <label>Rooms</label>
              <input type="number" min="1" value={form.numberOfRooms||1} onChange={e=>setForm({...form, numberOfRooms:e.target.value})} />
              <small className="muted">Available: {findEntity('HOTEL', form.bookingReferenceId)?.availableRooms ?? 0}</small>
            </>
          )}
          {form.bookingType!=='HOTEL' && (
            <>
              <label>Seats</label>
              <input type="number" min="1" value={form.numberOfSeats||1} onChange={e=>setForm({...form, numberOfSeats:e.target.value})} />
              <small className="muted">Available: {findEntity(form.bookingType, form.bookingReferenceId)?.seatsAvailable ?? 0}</small>
            </>
          )}
          {error && <p className="error">{error}</p>}
          {msg && <p className="success">{msg}</p>}
          <button type="submit">Save</button>
        </form>
      </Modal>
    </div>
  )
}


