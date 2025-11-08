import React, { useState } from 'react'
import styled from '@emotion/styled'
import { useAppDispatch } from '../store'
import { createSongRequest, fetchSongsRequest } from '../store/songSlice'

const Form = styled.form`
  background: #fff;
  padding: 12px;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(12,18,30,0.04);
  margin-bottom: 16px;
`
const Row = styled.div`display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap;`
const Input = styled.input`flex:1;padding:8px;border:1px solid #e6edf3;border-radius:6px;min-width:0;`
const Button = styled.button`padding:8px 12px;border-radius:6px;border:0;background:#2563eb;color:#fff;cursor:pointer;`

export default function SongForm() {
  const [title,setTitle] = useState('')
  const [artist,setArtist] = useState('')
  const [album,setAlbum] = useState('')
  const [genre,setGenre] = useState('')
  const dispatch = useAppDispatch()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if(!title||!artist||!album||!genre) return alert('All fields required')
    dispatch(createSongRequest({ title, artist, album, genre }))
    setTitle(''); setArtist(''); setAlbum(''); setGenre('')
    // refresh list after a short delay handled by saga (it will update store)
    setTimeout(()=>dispatch(fetchSongsRequest()), 300)
  }

  return (
    <Form onSubmit={submit}>
      <Row>
        <Input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <Input placeholder="Artist" value={artist} onChange={e=>setArtist(e.target.value)} />
      </Row>
      <Row>
        <Input placeholder="Album" value={album} onChange={e=>setAlbum(e.target.value)} />
        <Input placeholder="Genre" value={genre} onChange={e=>setGenre(e.target.value)} />
      </Row>
      <div style={{textAlign:'right'}}><Button type="submit">Add Song</Button></div>
    </Form>
  )
}
