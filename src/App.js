import Register from "./Register";
import Login from "./Login";
import Conference from "./Conference";

function App() {
  return (
    <div>
      <h1>Conference Management System</h1>

      <Register />
      <hr />

      <Login />
      <hr />

      <Conference />
    </div>
  );
}

export default App;