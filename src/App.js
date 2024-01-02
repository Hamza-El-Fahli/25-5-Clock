import './App.css';
import Labels from './components/Labels';
import Title from './components/Title';
import Session from './components/Session';


function App() {
  return (
    <div className='container'> 
      <Title/>
      <Labels /><br />
     <Session />
    </div>
  );
}

export default App;
