import React from 'react'

function Labels(props) {
    return (
        <div className="labels">
            <span id="break-label">
            <span>Break Length</span> <br />
            <button id="break-decrement">
            down
            </button>
            <span id="break-length">
            5
            </span>
            <button id="break-increment">
            up
            </button>
        </span>
        <span id="session-label">
        <span>Session Length</span>  <br />  
        <button id="session-decrement">
        down
        </button>
        <span id="session-length">
        25
        </span>
        <button id="session-increment">
        up
        </button>
                </span>
        </div>
    )
}

export default Labels
