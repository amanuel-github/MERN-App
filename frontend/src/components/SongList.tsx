import React, { useState } from 'react'
import styled from '@emotion/styled'
import { useSelector } from 'react-redux'
import { fetchSongsRequest, deleteSongRequest, updateSongRequest } from '../store/songSlice'
import { useAppDispatch } from '../store'

const List = styled.div`background:#fff;padding:12px;border-radius:8px;box-shadow:0 1px 2px rgba(12,18,30,0.04);`
const Item = styled.div`display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9;align-items:center;`
const Info = styled.div`flex:1;min-width:0;`
const Actions = styled.div`display:flex;gap:8px;`
const Button = styled.button`padding:6px 8px;border-radius:6px;border:0;cursor:pointer;`
const Small = styled.div`font-size:12px;color:#475569;`
const FilterRow = styled.div`display:flex;gap:8px;margin-bottom:12px;`
const Input = styled.input`padding:8px;border:1px solid #e6edf3;border-radius:6px;flex:1;`

export default function SongList(){
  const { items, loading } = useSelector((s: any)=>s.songs)
  const dispatch = useAppDispatch()
  const [editing, setEditing] = useState<string|null>(null)
  const [editValues, setEditValues] = useState({ title:'', artist:'', album:'', genre:'' })
  const [filter, setFilter] = useState('')

  const startEdit = (item:any) => {
    setEditing(item._id)
    setEditValues({ title:item.title, artist:item.artist, album:item.album, genre:item.genre })
  }
  const saveEdit = (id:string) => {
    dispatch(updateSongRequest({ id, data: editValues }))
    setEditing(null)
  }

  const remove = (id:string) => {
    if(confirm('Delete this song?')) dispatch(deleteSongRequest(id))
  }

  const applyFilter = () => {
    dispatch(fetchSongsRequest({ genre: filter }))
  }

  return (
    <List>
      <FilterRow>
        <Input placeholder="Filter by genre" value={filter} onChange={e=>setFilter(e.target.value)} />
        <Button onClick={applyFilter} style={{background:'#0f172a',color:'#fff'}}>Filter</Button>
        <Button onClick={()=>{ setFilter(''); dispatch(fetchSongsRequest()) }}>Clear</Button>
      </FilterRow>

      {loading && <div>Loading...</div>}
      {items.map((it:any)=>(
        <Item key={it._id}>
          <Info>
            {editing===it._id ? (
              <>
                <input value={editValues.title} onChange={e=>setEditValues({...editValues,title:e.target.value})} />
                <Small>Artist: <input value={editValues.artist} onChange={e=>setEditValues({...editValues,artist:e.target.value})} /></Small>
              </>
            ) : (
              <>
                <div style={{fontWeight:600}}>{it.title}</div>
                <Small>{it.artist} • {it.album} • {it.genre}</Small>
              </>
            )}
          </Info>
          <Actions>
            {editing===it._id ? (
              <>
                <Button onClick={()=>saveEdit(it._id)} style={{background:'#16a34a',color:'#fff'}}>Save</Button>
                <Button onClick={()=>setEditing(null)}>Cancel</Button>
              </>
            ) : (
              <>
                <Button onClick={()=>startEdit(it)}>Edit</Button>
                <Button onClick={()=>remove(it._id)} style={{background:'#ef4444',color:'#fff'}}>Delete</Button>
              </>
            )}
          </Actions>
        </Item>
      ))}
    </List>
  )
}
