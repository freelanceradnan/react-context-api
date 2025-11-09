import { useState,createContext } from "react";

export const StudentCtx=createContext();

const StudentProvider=(props)=>{
    const{children}=props
    const [studentList,setStudentList]=useState([])
    const [editMode,setEditMode]=useState(false)
    const [editableNote,setEditableNote]=useState(null)
    const [studentTitle,setStudentTitle]=useState("")
    const removeHandler=(studentid)=>{
    const updateNotes=studentList.filter(item=>item.id!==studentid)
    setStudentList(updateNotes)
  }
 
  const editHandler=(student)=>{
    setEditMode(true)
    setEditableNote(student)
    setStudentTitle(student.name)
   
  }
  const makePresentHandler=(student)=>{
    if(student.isPresent!==undefined){
      return alert(`your data is already in ${student.isPresent===true?'present list':'absent list'}`)
    }
    const updateNote=studentList.map((item)=>{
      if(item.id==student.id){
        return{...item,isPresent:true}
      }
      return item;
    })
    setStudentList(updateNote)
  }
  const makeAbsentHandler=(student)=>{
    if(student.isPresent!==undefined){
      return alert(`your data is alreay in ${student.ispresent===true?'present list':'absent list'}`)
    }
    const updateNote=studentList.map((item)=>{
      if(item.id==student.id){
        return{...item,isPresent:false}
      }
      return item;
    })
    setStudentList(updateNote)
  }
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

   const studentPass={
    studentList,
    setStudentList,
    editMode,
    setEditMode,
    editableNote,
    setEditableNote,
    studentTitle,
    setStudentTitle,
    editHandler,
    makeAbsentHandler,
    makePresentHandler,
    removeHandler,
    createHandler,
    submitHandler,
    changeHandler
   }
    return <StudentCtx.Provider value={studentPass}>
        {children}
    </StudentCtx.Provider>
}
export default StudentProvider