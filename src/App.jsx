import './App.css';
import Navbar from './Components/Navbar';
import Categories from './Components/Categories';
import List from './Components/List';
import { useState, useEffect } from 'react';

function App() {

  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState(0);
  const [searchtext, setSearchText] = useState('');
  
  async function loadData(){
    const data1 = await fetch('/data.json');
    const data2 = await data1.json();
    setData(data2);
    setLoading(false);
  }
  
  useEffect(() => {
    loadData();
    
  }, []);

  return (
    <>
     {!loading && <Navbar typeOnSearch={setSearchText}/>}
     {!loading && <Categories data={data["houses"]} selectCategory={setCategory} searchedText={searchtext}/>}
     <div className="flex justify-center">
     {!loading && <List data={data["houses"]} selectedCategory={category} searchedText={searchtext}/>}
     </div>
     
    </>
  )
}

export default App
