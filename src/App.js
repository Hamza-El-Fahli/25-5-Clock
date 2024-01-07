import React from 'react';
import './App.css';
import Audio from './audio/FCC- 25 + 5 Clock.wav';


class App extends React.Component {
  constructor(props) {
    super(props);
  }



  render() {
    return (
      <div className='container'>
        <Title />
        <Labels  />
        <Session    />
        <audio id='beep' style={{display:'none'}} type="audio/wav" src={Audio}>
        </audio>
      </div>
    );
  }
}


class Title extends React.Component {
  render() {
    return (
      <div className='title'>
        <h1>25+5 Clock</h1>
      </div>
    );
  }
}


class Labels extends React.Component {
  constructor(props){
      super(props)
  }
  


render() {
  return (
    <div className="labels">
      <span id="break-label">
        <span>Break Length</span> <br />
        <button  id="break-decrement">&#9660;</button>
        <span id="break-length"></span>
        <button   id="break-increment">&#9650;</button>
      </span>
      <span id="session-label">
        <span>Session Length</span> <br />
        <button  id="session-decrement">&#9660;</button>
        <span id="session-length"></span>
        <button id="session-increment">&#9650;</button>
      </span>
    </div>
  );
}
}




class Session extends React.Component {
  constructor(props) {
    super(props);

  }
  

  render() {

    return (
      <div>
        <div className='timer'
        // style={{
            // color : this.state.timer < 60 ? 'red' : 'white'
        // }}
        >
          <span id="timer-label"></span>
          <span id="time-left"></span>
        </div>
        <div className='session_constrols'>
          <span id="start_stop" >
                <button
                id="start">&#x25B6;</button>
                <button 
                id="stop">&#x275A;&#x275A;</button>
          </span>
          <button id="reset">&#x21BA;</button>
        </div>
      </div>
    );
  }
}




























export default App;
