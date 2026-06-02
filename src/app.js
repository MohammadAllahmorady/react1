import React from "react";
import Hello from "./hello";
import Timer from "./timer";

class App extends React.Component {
  constructor(){
    super();
    this.state={
      title: "سلام دوستان"
    }
  }
  handelSetTitle=()=>{
    this.setState({
      title: "بهترین تایمر دنیا"
    });
  }
  render() {
    return (
      <div className="main">
        <Hello title={this.state.title}/>
        <Timer handelSetTitle={this.handelSetTitle} stop={this.stopTimer} />
      </div>
    );
  }
}

export default App;