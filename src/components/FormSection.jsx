import {useContext } from "react";
import { StudentCtx } from "../contexts/StudentContext";

const FormSection = () => {
    const {studentTitle,editMode,submitHandler,changeHandler}=useContext(StudentCtx)
  
 
  return (
    <>
      <div>Input your data</div>
      
      <form onSubmit={submitHandler}>
        <input type="text" value={studentTitle} onChange={changeHandler} />
        <button type="submit">{editMode ? "update note" : "add data"}</button>
      </form>
    </>
  );
};
export default FormSection;
