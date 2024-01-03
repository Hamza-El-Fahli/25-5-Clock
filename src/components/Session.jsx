import React from 'react';

class Session extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      timer: props.timer,
      minutes: Math.round(this.props.timer / 60),
      seconds: ((this.props.timer % 60)),
      isInterval: false
    };
    this.startInterval = this.startInterval.bind(this);
    this.stopInterval = this.stopInterval.bind(this);
    this.resetTimer = this.resetTimer.bind(this);
    this.count = this.count.bind(this)
  }
  countInterval ;

  componentDidMount() {
    this.countInterval = {};
  }
  componentDidUpdate(prevProps) {
    // console.log('updated '+this.props.timer+' to '+prevProps.timer);
    if (this.props.timer !== prevProps.timer) {

      this.setState({
        timer: this.props.timer,
        minutes: Math.floor(this.props.timer / 60),
        seconds: this.props.timer % 60,
      });
    }
  }



  count() {
    console.log(this.state.timer)
    this.setState((previous) => ({
      timer: (previous.timer-1),
      minutes: Math.floor((previous.timer-1) / 60),
      seconds: (previous.timer-1) % 60,
    }), () => {
      this.props.setTimer(this.state.timer)
    })
  }
  startInterval() {
    if (this.state.isInterval === false) {
      this.countInterval = setInterval(this.count, 100);
      this.state.isInterval = true;
    }
  }
  stopInterval() {
    clearInterval(this.countInterval);
    this.state.isInterval = false;

  }
  resetTimer() {
    this.setState((previous) => ({
      timer: this.props.sL*60,
      minutes: Math.floor(this.props.sL),
      seconds: (this.props.sL*60 )% 60,
    }))

  }



  render() {
    // console.log('ssss')

    return (
      <div>
        <div className='timer'>
          <span id="timer-label">Session</span>
          <span id="time-left">{this.state.minutes < 10 ? '0' + this.state.minutes : this.state.minutes}:{this.state.seconds < 10 ? '0' + this.state.seconds : this.state.seconds}</span>
        </div>
        <div className='session_constrols'>
          <button onClick={this.startInterval} id="start">&#x25B6;</button>
          <button onClick={this.stopInterval} id="stop">&#x275A;&#x275A;</button>
          <button onClick={this.resetTimer} id="reset">&#x21BA;</button>
        </div>
      </div>
    );
  }
}

export default Session;
