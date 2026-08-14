import Header from "./Header";
import StudentCard from './StudentCard';
import  Counter from './components/Counter';
import TitleUpdater from './TitleUpdater';
import StudentList from './StudentList';
import Clock from './Clock';
import UserGreeting from './UserGreetings';
function StudentsPage() {
    return (
        <div>
          <UserGreeting isLoggedIn={true} />
          <Header />
          <h2>Current Students</h2>

          <StudentCard name="Jon Snow"
          studentId="S001"
          major="History of Westeros"
          />

          <StudentCard name="Monkey D Luffy"
          studentId="S002"
          major="Marine Biology"
          />

          <StudentCard name="Saul Goodman"
          studentId="S003"
          major="Law"
          />
          {/* useEffect Demo */}
          <h2>Student Data (API Simulation)</h2>
          <StudentList />

          {/* Counter Section (Section-1 Demo) */}
          <h2> Attendance Counter </h2>
          <Counter />

          {/* Title Updater */}
          <h2>Click Tracker (Updates Tab Title)</h2>
          <TitleUpdater />
          
          <h2>Live Digital Clock</h2>
          <Clock />

        </div>
    );
}
export default StudentsPage;