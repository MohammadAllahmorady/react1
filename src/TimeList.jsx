import { useContext } from "react";
import Item from "./item.jsx";
import { TestContext } from "./testContext.js";

const TimeList = (props) => {
  const context=useContext(TestContext);
  return (
    <div className="main_time_list">
      {context.timeArr.map((c) => (
        <Item key={Math.random()}>{c}</Item>
      ))}
    </div>
  );
};

export default TimeList;
