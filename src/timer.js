import React from "react";
import App from "./app.js";
import TimeList from "./TimeList.jsx";
import { TestContext } from "./testContext.js";



var interval;
class Timer extends React.Component {

static contextType = TestContext;

  constructor() {
    super();
    this.state = {
      hour: 0,
      minute: 0,
      second: 0,
      isStart: false,
    };
  }
  startTimer = () => {
    if (this.state.isStart == false) {
      this.setState({
        isStart: true,
      });
      interval = setInterval(() => {
        this.setState({
          second: this.state.second + 1,
        });
        if (this.state.second == 60) {
          this.setState({
            second: 0,
            minute: this.state.minute + 1,
          });
          if (this.state.minute == 60) {
            this.setState({
              minute: 0,
              hour: this.state.hour + 1,
            });
          }
        }
      }, 1000);
    }
  };

  stopTimer = () => {
    this.setState({
      isStart: false,
    });
    clearInterval(interval);
  };

  restTimer = () => {
    this.stopTimer();
    this.setState({
      hour: 0,
      minute: 0,
      second: 0,
    });
  };

  handleSaveTime = () => {
    let newTime = document.querySelector(".timer").innerHTML;
    this.context.setTimeArr([...this.context.timeArr , newTime]);
  };

  render() {
    let h = this.state.hour;
    let m = this.state.minute;
    let s = this.state.second;
    return (
      <>
        <h2 className="timer" onClick={this.handleSaveTime}>{`${h > 9 ? h : "0" + h} : ${
          m > 9 ? m : "0" + m
        } : ${s > 9 ? s : "0" + s}`}</h2>
        <div className="btn">
          <button onClick={this.restTimer}>reset</button>
          <button onClick={this.startTimer}>start</button>
          <button onClick={this.stopTimer}>stop</button>
          <button
            onClick={this.props.handelSetIsLight}
            style={{
              background: this.props.isLight ? "black" : "white",
              color: this.props.isLight ? "white" : "black",
            }}
          >
            {this.props.isLight ? "dark" : "light"}
          </button>
        </div>
      </>
    );
  }
}

export default Timer;
