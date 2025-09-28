import React from 'react'
import DataForm from './components/DataForm'
import './App.css';

function App(){
  return (
    <div className='App'>
      <header className='App-header'>
        <h1>React MongoDB Data App</h1>
      </header>
       <main>
        <DataForm />
       </main>
    </div>
  );
}

export default App
