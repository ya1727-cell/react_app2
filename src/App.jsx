import UsersList from './UsersList';
import TodoApp from './TodoApp';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 space-y-10">
      <UsersList />
      <TodoApp />
    </div>
  );
}
export default App;