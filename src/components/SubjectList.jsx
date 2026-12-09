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
        <div className="subject-list">
            <h2>My Subjects</h2>
            <ul>
                {subjects.map((subject)=>
                {
                    return <li key={subject}>{subject}</li>
                })}
            </ul>
            <input
                className="subject-input"
                type="text"
                placeholder="Enter subject name"
                value={newSubject}
                onChange={(event)=>setNewSubject(event.target.value)}
            />
            <button className="add-btn" onClick={addSubject}>Add Subject</button>
        </div>
    )
}

export default SubjectList