import React from 'react';
import './App.css';
import Labels from './components/Labels';
import Title from './components/Title';
import Session from './components/Session';
import Audio from './audio/FCC- 25 + 5 Clock.wav';


class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      BL: 5,
      SL: 25,
      timer: 25 * 60,
      break : false
    };
    this.setSL = this.setSL.bind(this);
    this.setBL = this.setBL.bind(this);
    this.setTimer = this.setTimer.bind(this);
    this.setBreak = this.setBreak.bind(this);
  }

  setBL = (newBL) => {
    this.setState({ BL: newBL });
  }; 
  

setSL = (newSL) => {
  this.setState({ SL: newSL });
  this.setState(()=>({ timer: newSL*60}))
};

setTimer = (newTimer,reseter = false) => {
  if(reseter){
    this.setState(()=>({
      BL: 5,
      SL: 25,
      timer: 25 * 60,
      break : false
    }));
    return 0;
  }
  if(newTimer == 0){
    this.setState({ timer: this.state.BL*60});
    this.startmusic();
  }
  else{
  this.setState({ timer: newTimer });
}
};


setBreak = (newBrake)=>{
  this.setState({break : newBrake});
}

componentDidMount() {

this.startmusic = ()=>{
  console.log('mosicaaaa');
  document.getElementById("beep").play();
}
this.startmusic = this.startmusic.bind(this);

}

  render() {
    return (
      <div className='container'>
        <Title />
        <Labels onBreakLength={this.setBL} BL={this.state.BL} SL={this.state.SL} onSessionLength={this.setSL} />
        <Session timer={this.state.timer} setTimer={this.setTimer} sL={this.state.SL} break={this.state.break}
        setBreak={this.setBreak}
        />
        <audio id='beep' style={{display:'none'}}>
        <source src={Audio} type="audio/wav" />
        </audio>
      </div>
    );
  }
}

export default App;
