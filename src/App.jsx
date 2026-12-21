import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";

const App = () => {
  return (
    // <Login/>

    <div className="min-h-screen bg-[#f4f4ef] px-5 py-8 sm:px-8 lg:px-12">
      <EmployeeDashboard />
    </div>
  );
};

export default App;
