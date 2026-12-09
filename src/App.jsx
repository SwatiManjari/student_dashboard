import ProfileCard from "./components/ProfileCard.jsx";
import Counter from "./components/Counter.jsx";
import SubjectList from "./components/SubjectList.jsx";
import Welcome from "./components/Welcome.jsx";

function App() {
  return (
    <div className="dashboard">

      <header className="header">
        <h1>Student Dashboard</h1>
        <p>Welcome back! Ready to make progress today?</p>
      </header>

      <section className="profile-section">
        <ProfileCard
          name="Swati Manjari Panda"
          course="BSc Computer Science"
          college="Gangadhar Meher University"
          semester={3}
        />
      </section>

      <section className="dashboard-grid">
        <div className="card">
          <Counter />
        </div>

        <div className="card">
          <SubjectList />
        </div>
      </section>
    <Welcome/>
    </div>
  );
}

export default App;