import InputField from "./components/inputField";
import TodoList from "./components/todoList";


function App() {
   return (
      <div className="min-h-screen flex flex-col items-center pt-10">
         <h1 className="flex justify-center">ToDo App</h1>
         <div className="">
            <InputField />
<div className="mt-[12px]">
            <TodoList />
            </div>
         </div>
      </div>
   );
}

export default App;
