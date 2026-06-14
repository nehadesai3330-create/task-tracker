import SideBar from "../components/sidebar";

function Tasks() {
  return (
    <div style={{ display: "flex" }}>
      <SideBar />

      <div style={{ padding: "30px", flex: 1 }}>
        <h1>📝 Tasks Page</h1>
        <p>Manage all tasks here.</p>
      </div>
    </div>
  );
}

export default Tasks;