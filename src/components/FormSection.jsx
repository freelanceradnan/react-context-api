import {useContext } from "react";
import { StudentCtx } from "../contexts/StudentContext";

const FormSection = () => {
    const {setStudentTitle,studentTitle,studentList,editableNote,setStudentList,setEditableNote,setEditMode,editMode}=useContext(StudentCtx)
  const changeHandler = (e) => {
    setStudentTitle(e.target.value);
  };
  const submitHandler = (e) => {
    e.preventDefault();
    if (studentTitle.trim() === "") {
      return alert(`please enter a valid data`);
    }
    editMode ? updateHandler() : createHandler();
  };
   const createHandler=()=>{
    const newNote={
      id:Date.now()+"",
      name:studentTitle,
      isPresent:undefined,
    }
    setStudentList([...studentList, newNote])
    setStudentTitle("")
  }
  const updateHandler=()=>{
    const updatedNotes=studentList.map((item)=>{
      if(item.id===editableNote.id){
        return{...item,name:studentTitle}
      }
      return item;
    })
  setStudentList(updatedNotes)
  setEditMode(false)
  setEditableNote(null)
  setStudentTitle("")
  }

 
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
