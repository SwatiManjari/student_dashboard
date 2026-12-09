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

    function removeSubject(index) {
        setSubjects(subjects.filter((_, i) => i !== index));
    }

    return(
        <div className="subject-list">
            <h2>My Subjects</h2>
            <ul>
                {subjects.map((subject,index)=>
                {
                    return <li key={subject}>{subject}
                        <button onClick={() => removeSubject(index)}>
                            Remove
                        </button>
                    </li>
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