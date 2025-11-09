import AbsentStudent from "./AbsentStudent"
import AllStudent from "./AllStudent"
import PresentStudent from "./PresentStudent"
import './App.css'

const TotalStudent=(props)=>{
    const {studentList,setStudentList,setEditMode,setEditableNote,setStudentTitle}=props
const toggle=(student)=>{
   const updateNotes=studentList.map((item)=>{
    if(item.id===student.id){
      return{...item,isPresent:!item.isPresent}
    }
    return item;
   })
   setStudentList(updateNotes)
  }
    return(
     <div className="react-app">
<AllStudent
      studentList={studentList}
      setStudentList={setStudentList}
      setEditMode={setEditMode}
      setEditableNote={setEditableNote}
      setStudentTitle={setStudentTitle}
      />
      <PresentStudent
      toggle={toggle}
      studentList={studentList}
      />
      <AbsentStudent
       toggle={toggle}
       studentList={studentList}
      />
      
  
     </div>
      
    )
}
export default TotalStudent