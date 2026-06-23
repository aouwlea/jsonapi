import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.css'
import List from "./List";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [contacts, setContacts] = useState([]);
  
  useEffect(()=> {
    // Mengambil Data
    axios.get("http://localhost:3000/contacts").then((res)=>{
      setContacts(res ?. data ?? []); //Return Array jika data api kosong
    })
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>DAFTAR KONTAK</p>
        
        <List data={contacts} />
      </header>
    </div>
  );
}

export default App;