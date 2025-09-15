import React from 'react'
import { useState } from 'react'
import data from './data'
import List from './components/List'

const App = () => {
  const [people, setPeople] = useState(data)
  return (
    <main>
      <section className='container'>
        <h4 style={{marginBottom: '15px', textAlign: 'center'}}>{people.length} birthdays today</h4>
        <List people={people} />
        <button onClick={()=> setPeople([])} type='submit' className='btn btn-block'>Clear All</button>
      </section>
    </main>
  )
}

export default App
