import React from 'react';

class Labels extends React.Component {
    constructor(props){
        super(props)
        this.state = {
            BL : props.BL,
            SL : props.SL
        }
        this.handleClickBLDec = this.handleClickBLDec.bind(this)
        this.handleClickBLInc = this.handleClickBLInc.bind(this)
        this.handleClickSLDec = this.handleClickSLDec.bind(this)
        this.handleClickSLInc = this.handleClickSLInc.bind(this)
    }
    handleClickBLDec() {

        if(this.state.BL > 1){this.setState((prevState) => ({
          BL: prevState.BL - 1,
        }), () => {
          this.props.onBreakLength(this.state.BL);
        });}
      }
    
handleClickBLInc(){
    
    this.setState((prevState) => ({
        BL: prevState.BL + 1,
      }), () => {
        this.props.onBreakLength(this.state.BL);
      });
}
handleClickSLDec(){
    if(this.state.SL > 1)
    this.setState((prevState) => ({
        SL: prevState.SL - 1,
      }), () => {
        this.props.onSessionLength(this.state.SL);
      });
}
handleClickSLInc(){
    this.setState((prevState) => ({
        SL: prevState.SL + 1,
      }), () => {
        this.props.onSessionLength(this.state.SL);
      });
}
    componentDidUpdate(prevProps){
      if ((this.props.SL !== prevProps.SL)||(this.props.BL !== prevProps.BL)) 
      this.setState(()=>({
        BL : this.props.BL,
        SL : this.props.SL
    }))
    }
  render() {
    return (
      <div className="labels">
        <span id="break-label">
          <span>Break Length</span> <br />
          <button onClick={this.handleClickBLDec} id="break-decrement">&#9660;</button>
          <span id="break-length">{this.state.BL}</span>
          <button onClick={this.handleClickBLInc}  id="break-increment">&#9650;</button>
        </span>
        <span id="session-label">
          <span>Session Length</span> <br />
          <button onClick={this.handleClickSLDec}  id="session-decrement">&#9660;</button>
          <span id="session-length">{this.state.SL}</span>
          <button onClick={this.handleClickSLInc} id="session-increment">&#9650;</button>
        </span>
      </div>
    );
  }
}

export default Labels;
