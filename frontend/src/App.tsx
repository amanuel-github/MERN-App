import React, { useEffect } from 'react'
import styled from '@emotion/styled'
import SongList from './components/SongList'
import SongForm from './components/SongForm'
import StatsPanel from './components/StatsPanel'
import { useAppDispatch } from './store'
import { fetchSongsRequest, fetchStatsRequest } from './store/songSlice'

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 20px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`

const Header = styled.header`
  margin-bottom: 18px;
  display:flex;
  justify-content:space-between;
  align-items:center;
`

const Title = styled.h1`
  margin:0;
  font-size:20px;
`

export default function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchSongsRequest());
    dispatch(fetchStatsRequest());
  }, [dispatch]);

  return (
    <>
      <Header>
        <Title>Songs Manager</Title>
        <div>Responsive • Redux-Saga • Emotion</div>
      </Header>

      <Container>
        <div>
          <SongForm />
          <SongList />
        </div>
        <aside>
          <StatsPanel />
        </aside>
      </Container>
    </>
  )
}
