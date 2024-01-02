import './App.css';
import BreakLabel from './components/BreakLabel';
import Title from './components/Title';
import SessionLabel from './components/SessionLabel';
import Session from './components/Session';


function App() {
  return (
    <div > 
      <Title/>
      <BreakLabel />
      <SessionLabel />
      <Session />
    </div>
  );
}

export default App;
