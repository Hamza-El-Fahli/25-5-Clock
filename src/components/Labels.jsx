import React from 'react'

function Labels(props) {
    return (
        <div className="labels">
            <span id="break-label">
            <span>Break Length</span> <br />
            <button id="break-decrement">
            &#9660;
            </button>
            <span id="break-length">
            5
            </span>
            <button id="break-increment">
            &#9650;
            </button>
        </span>
        <span id="session-label">
        <span>Session Length</span>  <br />  
        <button id="session-decrement">
        &#9660;
        </button>
        <span id="session-length">
        25
        </span>
        <button id="session-increment">
        &#9650;
        </button>
                </span>
        </div>
    )
}

export default Labels
