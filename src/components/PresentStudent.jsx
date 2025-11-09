import { useContext } from "react"
import { StudentCtx } from "../contexts/StudentContext"

const PresentStudent=()=>{
    const {studentList,toggle}=useContext(StudentCtx)
    return(
        <div className="present-student list">
    <h2>present student</h2>
    {studentList.filter((student)=>student.isPresent===true).map((student)=>(
      <li key={student.id}>
        <span>{student.name}</span>
        <button onClick={()=>toggle(student)}>accidentaly added</button>
      </li>
    ))}
  </div>
    )
}
export default PresentStudent