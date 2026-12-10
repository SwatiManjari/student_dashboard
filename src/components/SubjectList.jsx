import { useState, useEffect } from "react";

function SubjectList()
{
    const [subjects, setSubjects] = useState(() => {
    const savedSubjects = localStorage.getItem("subjects");

    return savedSubjects
        ? JSON.parse(savedSubjects)
        : ["React", "Data Structure", "Operating Systems"];
    });

    useEffect(() => {
    localStorage.setItem("subjects", JSON.stringify(subjects));
}, [subjects]);

    const [newSubject, setNewSubject] = useState("");

    function addSubject(){
        const trimmedSubject = newSubject.trim();
        if(newSubject.trim()==="")
            return;
        if (subjects.includes(trimmedSubject)) {
        alert("Subject already exists!");
        return;
        }
        setSubjects([...subjects,trimmedSubject]);
        setNewSubject("");
    }

    function removeSubject(index) {
        setSubjects(subjects.filter((_, i) => i !== index));
    }

    return(
        <div className="subject-list">
            <h2>My Subjects</h2>
            {subjects.length === 0 ? (
            <p>No subjects added yet!</p>) :
            (<ul>
                {subjects.map((subject, index) => (
                    <li key={index}>
                        {subject}
                        <button onClick={() => removeSubject(index)}>
                            Remove
                        </button>
                    </li>
                ))}
            </ul>)}
            <input
                className="subject-input"
                type="text"
                placeholder="Enter subject name"
                value={newSubject}
                onChange={(event)=>setNewSubject(event.target.value)}
            />
            <button className="add-btn" onClick={addSubject}>Add Subject</button>
            <button className="clear-btn" onClick={() => setSubjects([])}>
                Clear All
            </button>
        </div>
    )
}

export default SubjectList