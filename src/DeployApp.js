import React from "https://esm.sh/react"
import ReactDOM from "https://esm.sh/react-dom";

class App extends React.Component {
    constructor(props) {
      super(props);
      this.state ={
        timerOn : false,
        breakOn : false,
        time : 60 ,
        breakTime : 5,
        sessionTime : 1,
        inter : null,
      }
      this.start_stop = this.start_stop.bind(this)
      this.timing = this.timing.bind(this)
      this.reset = this.reset.bind(this)
      this.increment = this.increment.bind(this)
      this.decrement = this.decrement.bind(this)
    }
    timing(){
      if(this.state.time > 0){
      this.setState({
        time : this.state.time - 1
      })}
      else{if(this.state.breakOn === false){
        this.setState({
          breakOn : true,
          time : this.state.breakTime*60
        })
        playAudio()
    }
        else{
        this.setState({
            breakOn : false,
            time : this.state.sessionTime*60
          })}
      }
    }
    start_stop(){
        if(this.state.timerOn === false){
          this.setState({
            timerOn : true,
            inter:setInterval(this.timing, 50)
          })
          return
        }
        clearInterval(this.state.inter)
        this.setState({
          timerOn : false
        })
  
    }
    reset(){
      pauseAudio();
      if(this.state.timerOn == true)
        clearInterval(this.state.inter)
      this.setState({
        timerOn : false,
        breakOn : false,
        time : 1500 ,
        breakTime : 5,
        sessionTime : 25,
        inter : null,
      })
    }
  
    increment(e, actionType) {
      if (this.state.timerOn === false){
        if (actionType === "BREAK"){
          if (this.state.breakTime < 60 && this.state.breakTime >= 1) {
            this.setState({ breakTime: this.state.breakTime + 1 })
          }}
      if (actionType === "SESSION"){
        if (this.state.sessionTime < 60 && this.state.sessionTime >= 1) {
          this.setState({ sessionTime: this.state.sessionTime + 1 ,
            time : (this.state.sessionTime+1)*60})
        }}}
        return
    }
  
    decrement(e, actionType) {
      if (this.state.timerOn === false){
        if (actionType === "BREAK")
          if (this.state.breakTime <= 60 && this.state.breakTime > 1) {
            this.setState({ breakTime: this.state.breakTime - 1 })
          }
      if (actionType === "SESSION")
        if (this.state.sessionTime <= 60 && this.state.sessionTime > 1) {
          this.setState({ sessionTime: this.state.sessionTime - 1 ,
                          time : (this.state.sessionTime-1)*60})
        }}
        return
    }
  
  
  
  
  
    render() {
      return (
        <div className='container'>
           <div className='title'>
          <h1>25+5 Clock</h1>
        </div>
          <Labels  breakTime={this.state.breakTime} sessionTime={this.state.sessionTime} 
            increment={this.increment} decrement={this.decrement}
          />
          <Session 
          breakOn={this.state.breakOn}
            timer={this.state.time} start_stop={this.start_stop} reset={this.reset}
            />
          <audio id='beep' style={{display:'none'}} type="audio/wav" src={'https://cdn.freecodecamp.org/testable-projects-fcc/audio/BeepSound.wav'}>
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
          <button  id="break-decrement" onClick={(e)=>this.props.decrement(e,"BREAK")}>&#9660;</button>
          <span id="break-length">{this.props.breakTime}</span>
          <button   id="break-increment" onClick={(e)=>this.props.increment(e,"BREAK")}>&#9650;</button>
        </span>
        <span id="session-label">
          <span>Session Length</span> <br />
          <button  id="session-decrement" onClick={(e)=>this.props.decrement(e,"SESSION")} >&#9660;</button>
          <span id="session-length">{this.props.sessionTime}</span>
          <button id="session-increment" onClick={(e)=>this.props.increment(e,"SESSION")}>&#9650;</button>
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
      let min =  Math.floor(this.props.timer/60)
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
            <span id="timer-label">{this.props.breakOn ? "Break" : "Session"}</span>
            <span id="time-left">{this.getMinutes()+':'+this.getSeconds()}</span>
          </div>
          <div className='session_constrols'>
            <span id="start_stop"  onClick={this.props.start_stop}>
                  <button 
                  id="start" >&#x25B6;</button>
                  <button 
                  id="stop">&#x275A;&#x275A;</button>
            </span>
            <button id="reset" onClick={this.props.reset}>&#x21BA;</button>
          </div>
        </div>
      );
    }
  }
  

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('app')
);

const audio = document.getElementById('beep');

function playAudio() {
    audio.play();
}

function pauseAudio() {
   audio.currentTime = 0;
    audio.pause();
}


