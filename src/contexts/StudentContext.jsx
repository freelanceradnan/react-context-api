import { useState,createContext } from "react";

export const StudentCtx=createContext();

const StudentProvider=(props)=>{
    const{children}=props
    const [studentList,setStudentList]=useState([])
    const [editMode,setEditMode]=useState(false)
    const [editableNote,setEditableNote]=useState(null)
    const [studentTitle,setStudentTitle]=useState("")
   const studentPass={
    studentList,
    setStudentList,
    editMode,
    setEditMode,
    editableNote,
    setEditableNote,
    studentTitle,
    setStudentTitle
   }
    return <StudentCtx.Provider value={studentPass}>
        {children}
    </StudentCtx.Provider>
}
export default StudentProvider