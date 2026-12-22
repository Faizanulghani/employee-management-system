import AllTask from "../other/AllTask";
import CreateTask from "../other/CreateTask";
import Header from "../other/Header";

const AdminDashboard = () => {
  return (
    <main className="min-h-screen bg-[#f4f4ef] px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-360">
        <Header />
        <CreateTask />
        <AllTask />
      </div>
    </main>
  );
};

export default AdminDashboard;
