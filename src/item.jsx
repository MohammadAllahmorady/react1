import { useContext } from "react";
import { TestContext } from "./testContext.js";

const Item =(props)=>{
  const context=useContext(TestContext);

 const handleDeleteItem=(e)=>{
 context.setTimeArr(context.timeArr.filter((a)=>(
  a!=e.target.innerHTML
 )));
 };

  return(
    <div onClick={handleDeleteItem}>
     {props.children}
    </div>
  )
};

export default Item;