import React, { useEffect, useState } from "react";
import Hello from "./hello";
import Timer from "./timer";
import TimeList from "./TimeList.jsx";
import { TestContext } from "./testContext.js";

const App = () => {
  const [title, setTitle] = useState("سلام دوستان");
  const [isLight, setIsLight] = useState(false);
  const [timeArr, setTimeArr] = useState(["00:05:12", "00:06:12"]);

  const handelSetIsLight = () => {
    setIsLight(!isLight);
  };

  // useEffect(()=>{
  // console.log("change");

  // return ()=>{}
  // },[isLight])

  return (
    <TestContext.Provider value={{ timeArr, setTimeArr }}>
      <div className="main" style={{ background: isLight ? "white" : "black" }}>
        <Hello title={title} />
        <Timer isLight={isLight} handelSetIsLight={handelSetIsLight} />
        <TimeList />
      </div>
    </TestContext.Provider>
  );
};

export default App;
