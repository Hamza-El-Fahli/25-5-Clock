import React from 'react'

function Session() {
  return (
    <div>
      <div>
        <span id="timer-label">Session</span>
        <span id="time-left">25:00</span>
      </div>
      <div>
      <button id="start_stop">start-stop</button>
      <button id="reset">reset</button>
      </div>
    </div>
  )
}

export default Session
