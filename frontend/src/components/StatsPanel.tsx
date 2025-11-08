import React from 'react'
import styled from '@emotion/styled'
import { useSelector } from 'react-redux'

const Card = styled.div`background:#fff;padding:12px;border-radius:8px;box-shadow:0 1px 2px rgba(12,18,30,0.04);margin-bottom:12px;`
const Row = styled.div`display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px dashed #f1f5f9;`

export default function StatsPanel(){
  const { stats } = useSelector((s:any)=>s.songs)
  return (
    <div>
      <Card>
        <h3 style={{margin:'0 0 8px 0'}}>Overview</h3>
        <div>Total Songs: {stats?.totalSongs ?? '—'}</div>
        <div>Artists: {stats?.totalArtists ?? '—'}</div>
        <div>Albums: {stats?.totalAlbums ?? '—'}</div>
        <div>Genres: {stats?.totalGenres ?? '—'}</div>
      </Card>

      <Card>
        <h4 style={{margin:'0 0 8px 0'}}>Songs by Genre</h4>
        {stats?.genreStats?.map((g:any)=>(
          <Row key={g._id}><div>{g._id}</div><div>{g.count}</div></Row>
        )) || <div>No data</div>}
      </Card>

      <Card>
        <h4 style={{margin:'0 0 8px 0'}}>Artists</h4>
        {stats?.artistStats?.map((a:any)=>(
          <Row key={a._id}><div>{a._id}</div><div>{a.songs} songs • {a.albumCount} albums</div></Row>
        )) || <div>No data</div>}
      </Card>
    </div>
  )
}
