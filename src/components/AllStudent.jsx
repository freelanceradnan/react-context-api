import { useContext } from "react"
import { StudentCtx } from "../contexts/StudentContext"

const AllStudent=()=>{
  const {studentList,editHandler,removeHandler,makeAbsentHandler,makePresentHandler}=useContext(StudentCtx)

    
    return(
<div className="all-student list">
    <h2>all student</h2>
    {studentList.map((student)=>(
      <li key={student.id}>
        <span>{student.name}</span>
        <button onClick={()=>editHandler(student)}>edit</button>
        <button onClick={()=>removeHandler(student.id)}>delete</button>
        <button onClick={()=>makePresentHandler(student)}>make present</button>
        <button onClick={()=>makeAbsentHandler(student)}>make absent</button>
      </li>
    ))}
  </div>
    )
}
export default AllStudent;