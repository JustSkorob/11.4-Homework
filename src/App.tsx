import './App.css'
import { WorldClockList } from './components/WorldClockList'
import { NotesList } from './components/notes/NotesList'

function App() {
  return (
    <div className="App">
      <h1>React Homework</h1>
      
      <section style={{ marginBottom: '40px', borderBottom: '2px solid #eee', paddingBottom: '20px' }}>
        <WorldClockList />
      </section>

      <section>
        <NotesList />
      </section>
    </div>
  )
}

export default App
