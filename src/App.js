import React from 'react';
import './App.css';
import Labels from './components/Labels';
import Title from './components/Title';
import Session from './components/Session';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      BL: 5,
      SL: 25,
      timer: 25 * 60,
    };
    this.setSL = this.setSL.bind(this);
    this.setBL = this.setBL.bind(this);
    this.setTimer = this.setTimer.bind(this);
  }

  setBL = (newBL) => {
  this.setState({ BL: newBL });
};

setSL = (newSL) => {
  this.setState({ SL: newSL });
  this.setState(()=>({ timer: newSL*60}))
};

setTimer = (newTimer) => {
  this.setState({ timer: newTimer });
};


  render() {
    return (
      <div className='container'>
        <Title />
        <Labels onBreakLength={this.setBL} onSessionLength={this.setSL} />
        <Session timer={this.state.timer} setTimer={this.setTimer} sL={this.state.SL} />

      </div>
    );
  }
}

export default App;
