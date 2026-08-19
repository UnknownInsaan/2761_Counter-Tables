import React from "react";
import students from "../data";

function Table(){
    return(
        <table border="1">
            <thead>
                <tr>
                    <td>Name</td>
                    <td>Course</td>
                    <td>Marks</td>
                    <td>Attendance</td>
                    <td>Final Status</td>
                </tr>
            </thead>
            <tbody>
                {
                    students.map((student)=>{
                        return <tr>
                            <td>{student.name}</td>
                            <td>{student.marks}</td>
                            <td>{student.course}</td>
                            <td>{student.attendance}</td>
                            <td>{student.marks>50?"PASS":"FAIL"}</td>
                        </tr>
                    })
                }
            </tbody>
        </table>
    )
}

export default Table;