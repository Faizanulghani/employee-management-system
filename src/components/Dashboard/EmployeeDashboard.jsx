import Header from "./components/other/Header";
import TaskListNumbers from "./components/other/TaskListNumbers";
import TaskList from "./components/TaskList/TaskList";
const EmployeeDashboard = () => {
  return (
    <div className="min-h-screen bg-[#f4f4ef] px-5 py-8 sm:px-8 lg:px-12">
      <Header />
      <TaskListNumbers />
      <TaskList />
    </div>
  );
};

export default EmployeeDashboard;
