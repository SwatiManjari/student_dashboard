import { useState } from 'react'
import ProfileCard from "./components/ProfileCard.jsx"
import Counter from "./components/Counter.jsx"
import SubjectList from './components/SubjectList.jsx';

function App() {
  return(
    <>
      <div>
        <h1>Student Dashboard</h1>
        <p>Welcome to your dashboard!</p>
      </div>
      <ProfileCard
        name="Swati Manjari Panda"
        course="BSc Computer Science"
        college="Gangadhar Meher University"
        semester={3}
      />
      <ProfileCard
        name="Gulluu"
        course="ABCD"
        college="XYZ"
        semester={4}
      />
      <Counter/>
      <SubjectList/>
    </>
  );
}

export default App