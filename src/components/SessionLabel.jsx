import React from 'react'

function SessionLabel() {
  return (
    <div id="session-label">
            <span>Session Length</span>    
            <button id="session-decrement">
            down
            </button>
            <span id="session-length">
            25
            </span>
            <button id="session-increment">
            up
            </button>
    </div>
  )
}

export default SessionLabel
