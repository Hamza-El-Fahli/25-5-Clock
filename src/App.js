import React from 'react';
import './App.css';
import Audio from './audio/FCC- 25 + 5 Clock.wav';


class App extends React.Component {
  constructor(props) {
    super(props);
    this.state ={
      timerOn : false,
      breakOn : false,
      time : 1500 ,
      breakTime : 5,
      sessionTime : 25,
      inter : null,
    }
    this.start_stop = this.start_stop.bind(this)
    this.timing = this.timing.bind(this)
  }
  timing(){
    this.setState({
      time : this.state.time - 1
    })
  }
  start_stop(){
    console.log(this.state.timerOn)
      if(this.state.timerOn === false){
        this.setState({
          timerOn : true,
          inter:setInterval(this.timing, 100)
        })
        return
      }
      clearInterval(this.state.inter)
      this.setState({
        timerOn : false
      })

  }


  render() {
    return (
      <div className='container'>
         <div className='title'>
        <h1>25+5 Clock</h1>
      </div>
        <Labels  breakTime={this.state.breakTime} sessionTime={this.state.sessionTime} />
        <Session   timer={this.state.time} start_stop={this.start_stop} />
        <audio id='beep' style={{display:'none'}} type="audio/wav" src={Audio}>
        </audio>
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
        <span id="break-length">{this.props.breakTime}</span>
        <button   id="break-increment">&#9650;</button>
      </span>
      <span id="session-label">
        <span>Session Length</span> <br />
        <button  id="session-decrement">&#9660;</button>
        <span id="session-length">{this.props.sessionTime}</span>
        <button id="session-increment">&#9650;</button>
      </span>
    </div>
  );
}
}




class Session extends React.Component {
  constructor(props) {
    super(props);
    this.getMinutes = this.getMinutes.bind(this)
    this.getSeconds = this.getSeconds.bind(this)
  }
  getMinutes(){
    let min =  Math.round(this.props.timer/60)
    return ( min < 10 ? '0'+min : min)

  }
  getSeconds(){
    let sec =  this.props.timer%60 
    return ( sec < 10 ? '0'+sec : sec)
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
          <span id="time-left">{this.getMinutes()+':'+this.getSeconds()}</span>
        </div>
        <div className='session_constrols'>
          <span id="start_stop"  >
                <button onClick={this.props.start_stop}
                id="start" >&#x25B6;</button>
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
