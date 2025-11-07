import { useEffect, useState } from 'react'
import { AdminService } from '../services/adminService.js'
import { getUserId } from '../services/auth.js'
import Modal from '../components/Modal.jsx'

export default function AdminDashboard() {
  const adminId = getUserId()
  const [tab, setTab] = useState('hotels')
  const [lists, setLists] = useState({ hotels: [], flights: [], buses: [], users: [] })
  const [modalOpen, setModalOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [form, setForm] = useState({})
  const [message, setMessage] = useState('')

  const loadAll = async () => {
    const [hotels, flights, buses, users] = await Promise.all([
      AdminService.listHotels().then(r=>r.data),
      AdminService.listFlights().then(r=>r.data),
      AdminService.listBuses().then(r=>r.data),
      AdminService.listUsers().then(r=>r.data)
    ])
    setLists({ hotels, flights, buses, users })
  }

  useEffect(()=>{ loadAll() }, [])

  const openCreate = () => { setEditItem(null); setForm({}); setModalOpen(true) }
  const openEdit = (item) => { setEditItem(item); setForm(item); setModalOpen(true) }

  const saveEntity = async (e) => {
    e.preventDefault(); setMessage('')
    try {
      if (tab === 'hotels') {
        if (editItem) await AdminService.updateHotel(adminId, editItem.id, form)
        else await AdminService.addHotel(adminId, form)
      }
      if (tab === 'flights') {
        if (editItem) await AdminService.updateFlight(adminId, editItem.id, form)
        else await AdminService.addFlight(adminId, form)
      }
      if (tab === 'buses') {
        if (editItem) await AdminService.updateBus(adminId, editItem.id, form)
        else await AdminService.addBus(adminId, form)
      }
      await loadAll(); setModalOpen(false); setEditItem(null)
      setMessage('Saved successfully')
    } catch {
      setMessage('Save failed (check token/role and data)')
    }
  }

  const deleteEntity = async (id) => {
    if (!confirm('Delete this item?')) return
    try {
      if (tab === 'hotels') await AdminService.deleteHotel(adminId, id)
      if (tab === 'flights') await AdminService.deleteFlight(adminId, id)
      if (tab === 'buses') await AdminService.deleteBus(adminId, id)
      await loadAll()
    } catch {}
  }

  const renderTable = (items, columns) => (
    <table style={{width:'100%', background:'#fff', borderCollapse:'collapse'}}>
      <thead>
        <tr>
          {columns.map(c => <th key={c.key} style={{textAlign:'left', padding:8, borderBottom:'1px solid #eee'}}>{c.label}</th>)}
          <th style={{padding:8}}></th>
        </tr>
      </thead>
      <tbody>
        {items.map(item => (
          <tr key={item.id}>
            {columns.map(c => <td key={c.key} style={{padding:8, borderBottom:'1px solid #f2f2f2'}}>{String(item[c.key] ?? '')}</td>)}
            <td style={{padding:8}}>
              <button onClick={()=>openEdit(item)} style={{marginRight:8}}>Edit</button>
              <button onClick={()=>deleteEntity(item.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <button onClick={()=>setTab('hotels')} disabled={tab==='hotels'}>Hotels</button>
        <button onClick={()=>setTab('flights')} disabled={tab==='flights'}>Flights</button>
        <button onClick={()=>setTab('buses')} disabled={tab==='buses'}>Buses</button>
        <button onClick={()=>setTab('users')} disabled={tab==='users'}>Users</button>
        {tab!=='users' && <button onClick={openCreate} style={{marginLeft:'auto'}}>+ New</button>}
      </div>
      {message && <p className="success">{message}</p>}

      {tab==='hotels' && renderTable(lists.hotels, [
        { key:'id', label:'ID' },
        { key:'name', label:'Name' },
        { key:'location', label:'Location' },
        { key:'availableRooms', label:'Available Rooms' }
      ])}

      {tab==='flights' && renderTable(lists.flights, [
        { key:'id', label:'ID' },
        { key:'airline', label:'Airline' },
        { key:'source', label:'From' },
        { key:'destination', label:'To' },
        { key:'departureTime', label:'Departure' },
        { key:'arrivalTime', label:'Arrival' },
        { key:'seatsAvailable', label:'Available Seats' }
      ])}

      {tab==='buses' && renderTable(lists.buses, [
        { key:'id', label:'ID' },
        { key:'operator', label:'Operator' },
        { key:'source', label:'From' },
        { key:'destination', label:'To' },
        { key:'departureTime', label:'Departure' },
        { key:'arrivalTime', label:'Arrival' },
        { key:'seatsAvailable', label:'Available Seats' }
      ])}

      {tab==='users' && renderTable(lists.users, [
        { key:'id', label:'ID' },
        { key:'username', label:'Username' },
        { key:'email', label:'Email' }
      ])}

      <Modal open={modalOpen} title={(editItem?'Edit ':'New ')+tab.slice(0,-1)} onClose={()=>setModalOpen(false)}>
        <form className="form" onSubmit={saveEntity}>
          {tab==='hotels' && (
            <>
              <input placeholder="Hotel Name" value={form.name||''} onChange={e=>setForm({...form, name:e.target.value})} required />
              <input placeholder="Location" value={form.location||''} onChange={e=>setForm({...form, location:e.target.value})} required />
              <input placeholder="Available Rooms" type="number" min="0" value={form.availableRooms||0} onChange={e=>setForm({...form, availableRooms:Number(e.target.value)})} required />
            </>
          )}
          {tab==='flights' && (
            <>
              <input placeholder="Airline Name" value={form.airline||''} onChange={e=>setForm({...form, airline:e.target.value})} required />
              <input placeholder="Source Airport/City" value={form.source||''} onChange={e=>setForm({...form, source:e.target.value})} required />
              <input placeholder="Destination Airport/City" value={form.destination||''} onChange={e=>setForm({...form, destination:e.target.value})} required />
              <input placeholder="Departure Time (e.g., 10:30 AM)" value={form.departureTime||''} onChange={e=>setForm({...form, departureTime:e.target.value})} required />
              <input placeholder="Arrival Time (e.g., 2:45 PM)" value={form.arrivalTime||''} onChange={e=>setForm({...form, arrivalTime:e.target.value})} required />
              <input placeholder="Available Seats" type="number" min="0" value={form.seatsAvailable||0} onChange={e=>setForm({...form, seatsAvailable:Number(e.target.value)})} required />
            </>
          )}
          {tab==='buses' && (
            <>
              <input placeholder="Bus Operator" value={form.operator||''} onChange={e=>setForm({...form, operator:e.target.value})} required />
              <input placeholder="Source City" value={form.source||''} onChange={e=>setForm({...form, source:e.target.value})} required />
              <input placeholder="Destination City" value={form.destination||''} onChange={e=>setForm({...form, destination:e.target.value})} required />
              <input placeholder="Departure Time (e.g., 8:00 AM)" value={form.departureTime||''} onChange={e=>setForm({...form, departureTime:e.target.value})} required />
              <input placeholder="Arrival Time (e.g., 6:30 PM)" value={form.arrivalTime||''} onChange={e=>setForm({...form, arrivalTime:e.target.value})} required />
              <input placeholder="Available Seats" type="number" min="0" value={form.seatsAvailable||0} onChange={e=>setForm({...form, seatsAvailable:Number(e.target.value)})} required />
            </>
          )}
          <button type="submit">Save</button>
        </form>
      </Modal>
    </div>
  )
}


