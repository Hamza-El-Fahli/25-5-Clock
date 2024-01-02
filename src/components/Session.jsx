import React from 'react';

class Session extends React.Component {
  render() {
    return (
      <div>
        <div className='timer'>
          <span id="timer-label">Session</span>
          <span id="time-left">25:00</span>
        </div>
        <div className='session_constrols'>
          <button id="start">&#x25B6;</button>
          <button id="stop">&#x275A;&#x275A;</button>
          <button id="reset">&#x21BA;</button>
        </div>
      </div>
    );
  }
}

export default Session;
