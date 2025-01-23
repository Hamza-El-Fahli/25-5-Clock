import React from "react"
import "./App.css"

// Audio file for the beep sound
const AudioLink = "https://cdn.freecodecamp.org/testable-projects-fcc/audio/BeepSound.wav"

class App extends React.Component {
  constructor(props) {
    super(props)
    this.audioRef = React.createRef() // Create a ref for the audio element
    this.state = {
      timerOn: false, // Indicates if the timer is running
      breakOn: false, // Indicates if it's break time
      time: 60, // Current time in seconds
      breakTime: 5, // Break duration in minutes
      sessionTime: 1, // Session duration in minutes
      inter: null, // Interval ID for the timer
    }
    // Binding methods to the class instance
    this.start_stop = this.start_stop.bind(this)
    this.timing = this.timing.bind(this)
    this.reset = this.reset.bind(this)
    this.increment = this.increment.bind(this)
    this.decrement = this.decrement.bind(this)
  }

  // Play the audio beep
  playAudio() {
    const audio = this.audioRef.current
    if (audio) {
      audio.play()
    }
  }

  // Pause and reset the audio
  pauseAudio() {
    const audio = this.audioRef.current
    if (audio) {
      audio.currentTime = 0
      audio.pause()
    }
  }

  // Main timing function
  timing() {
    if (this.state.time > 0) {
      this.setState({
        time: this.state.time - 1,
      })
    } else {
      if (this.state.breakOn === false) {
        // Switch to break time
        this.setState({
          breakOn: true,
          time: this.state.breakTime * 60,
        })
        this.playAudio()
      } else {
        // Switch back to session time
        this.setState({
          breakOn: false,
          time: this.state.sessionTime * 60,
        })
      }
    }
  }

  // Start or stop the timer
  start_stop() {
    if (this.state.timerOn === false) {
      this.setState({
        timerOn: true,
        inter: setInterval(this.timing, 50),
      })
      return
    }
    clearInterval(this.state.inter)
    this.setState({
      timerOn: false,
    })
  }

  // Reset the timer and all settings
  reset() {
    this.pauseAudio()
    if (this.state.timerOn == true) clearInterval(this.state.inter)
    this.setState({
      timerOn: false,
      breakOn: false,
      time: 1500,
      breakTime: 5,
      sessionTime: 25,
      inter: null,
    })
  }

  // Increment break or session time
  increment(e, actionType) {
    if (this.state.timerOn === false) {
      if (actionType === "BREAK") {
        if (this.state.breakTime < 60 && this.state.breakTime >= 1) {
          this.setState({ breakTime: this.state.breakTime + 1 })
        }
      }
      if (actionType === "SESSION") {
        if (this.state.sessionTime < 60 && this.state.sessionTime >= 1) {
          this.setState({
            sessionTime: this.state.sessionTime + 1,
            time: (this.state.sessionTime + 1) * 60,
          })
        }
      }
    }
    return
  }

  // Decrement break or session time
  decrement(e, actionType) {
    if (this.state.timerOn === false) {
      if (actionType === "BREAK")
        if (this.state.breakTime <= 60 && this.state.breakTime > 1) {
          this.setState({ breakTime: this.state.breakTime - 1 })
        }
      if (actionType === "SESSION")
        if (this.state.sessionTime <= 60 && this.state.sessionTime > 1) {
          this.setState({
            sessionTime: this.state.sessionTime - 1,
            time: (this.state.sessionTime - 1) * 60,
          })
        }
    }
    return
  }

  render() {
    return (
      <div className="container">
        <div className="title">
          <h1>25+5 Clock</h1>
        </div>
        <Labels
          breakTime={this.state.breakTime}
          sessionTime={this.state.sessionTime}
          increment={this.increment}
          decrement={this.decrement}
        />
        <Session breakOn={this.state.breakOn} timer={this.state.time} start_stop={this.start_stop} reset={this.reset} />
        <audio
          id="beep"
          ref={this.audioRef} // Attach the ref here
          style={{ display: "none" }}
          type="audio/wav"
          src={AudioLink}
        ></audio>
      </div>
    )
  }
}

// Component for displaying and adjusting break and session lengths
class Labels extends React.Component {
  constructor(props) {
    super(props)
  }
  render() {
    return (
      <div className="labels">
        <span id="break-label">
          <span>Break Length</span> <br />
          <button id="break-decrement" onClick={(e) => this.props.decrement(e, "BREAK")}>
            &#9660;
          </button>
          <span id="break-length">{this.props.breakTime}</span>
          <button id="break-increment" onClick={(e) => this.props.increment(e, "BREAK")}>
            &#9650;
          </button>
        </span>
        <span id="session-label">
          <span>Session Length</span> <br />
          <button id="session-decrement" onClick={(e) => this.props.decrement(e, "SESSION")}>
            &#9660;
          </button>
          <span id="session-length">{this.props.sessionTime}</span>
          <button id="session-increment" onClick={(e) => this.props.increment(e, "SESSION")}>
            &#9650;
          </button>
        </span>
      </div>
    )
  }
}

// Component for displaying the timer and control buttons
class Session extends React.Component {
  constructor(props) {
    super(props)
    this.getMinutes = this.getMinutes.bind(this)
    this.getSeconds = this.getSeconds.bind(this)
  }

  // Convert timer to minutes
  getMinutes() {
    const min = Math.floor(this.props.timer / 60)
    return min < 10 ? "0" + min : min
  }

  // Get remaining seconds
  getSeconds() {
    const sec = this.props.timer % 60
    return sec < 10 ? "0" + sec : sec
  }

  render() {
    return (
      <div>
        <div className="timer">
          <span id="timer-label">{this.props.breakOn ? "Break" : "Session"}</span>
          <span id="time-left">{this.getMinutes() + ":" + this.getSeconds()}</span>
        </div>
        <div className="session_constrols">
          <span id="start_stop" onClick={this.props.start_stop}>
            <button id="start">&#x25B6;</button>
            <button id="stop">&#x275A;&#x275A;</button>
          </span>
          <button id="reset" onClick={this.props.reset}>
            &#x21BA;
          </button>
        </div>
      </div>
    )
  }
}

export default App

