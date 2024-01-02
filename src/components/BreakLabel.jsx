import React from 'react'

function BreakLabel() {
    return (
        <div id="break-label">
            <span>Break Length</span>
            <button id="break-decrement">
            down
            </button>
            <span id="break-length">
            5
            </span>
            <button id="break-increment">
            up
            </button>
        </div>
    )
}

export default BreakLabel
