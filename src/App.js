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
  }

  setBL = (newBL) => {
  this.setState({ BL: newBL });
};

setSL = (newSL) => {
  this.setState({ SL: newSL });
};

setTimer = (newTimer) => {
  this.setState({ timer: newTimer });
};


  render() {
    return (
      <div className='container'>
        <Title />
        <Labels BL={this.state.BL} setBL={this.setBL} SL={this.state.SL} setSL={this.setSL} />
        <Session timer={this.state.timer} setTimer={this.setTimer} />

      </div>
    );
  }
}

export default App;
