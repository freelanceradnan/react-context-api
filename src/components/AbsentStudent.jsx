import { useContext } from "react"
import { StudentCtx } from "../contexts/StudentContext"

const AbsentStudent=()=>{
    const {studentList,toggle}=useContext(StudentCtx)
    return(
        <div className="absent-student list">
    <h2>absent student</h2>
    {studentList.filter((student)=>student.isPresent===false).map((student)=>(
      <li key={student.id}>
        <span>{student.name}</span>
        <button onClick={()=>toggle(student)}>accidentaly added</button>
      </li>
    ))}
  </div>
    )
}
export default AbsentStudent