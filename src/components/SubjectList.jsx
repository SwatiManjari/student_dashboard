import {useState} from "react";

function SubjectList()
{
    const [subjects,setSubjects]=useState(
        ["React","Data Structure","Operating Systems"]
    )

    const [newSubject, setNewSubject] = useState("");

    function addSubject(){
        if(newSubject.trim()==="")
            return;
        setSubjects([...subjects,newSubject]);
        setNewSubject("");
    }

    return(
        <div>
            <h2>My Subjects</h2>
            <ul>
                {subjects.map((subject)=>
                {
                    return <li key={subject}>{subject}</li>
                })}
            </ul>
            <input
                type="text"
                placeholder="Enter subject name"
                value={newSubject}
                onChange={(event)=>setNewSubject(event.target.value)}
            />
            <button onClick={addSubject}>Add Subject</button>
        </div>
    )
}

export default SubjectList