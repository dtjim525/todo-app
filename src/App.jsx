import { useState } from 'react'
import './App.css'
// import Welcome from './components/Welcome';
// import UserCard from './components/UserCard';
// import Repairs from './components/Repairs';
// import UserCard2 from './components/UserCard2';

// function Counter() {
//   const [count, setCount] = useState(0);
//   function increase() {
//     setCount(count + 1);
//   }
//   function decrease() {
//     setCount(count - 1);
//   }
//   return count
// }


// LOGIN INPUT

// function App(){
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   function login(){
//     alert(email);
//   }
//   return(
//     <div>
//       <input type="email"
//       placeholder="Email"
//       onChange={(e)=> setEmail(e.target.value)} />

//       <input type="password"
//       placeholder='Password'
//       onChange={(e)=> setPassword(e.target.value)} />

//       <button onClick={login}>
//         LOGIN
//         </button>
//     </div>
//   );
// }
// export default App;

//   TO DO APP

// function App(){
//   const[task, setTask] = useState("");
//   const[tasks, setTasks] = useState([]);

//   function addTask(){
//     if(task ==""){
//       alert("Please enter a task");
//       return;
//     }
//     setTasks([...tasks, task]);

//     setTask("");
//   }

//   function deleteTask(index){
//     const updateTasks = tasks.filter((intem,i)=> i !== index)
//     setTasks(updateTasks);
//   }

//   return(
//     <div className='container'>
//       <h1>TODO App</h1>
//       <input type="text" 
//       placeholder='Enter Task'
//       value={task}
//       onChange={(e)=> setTask(e.target.value)} />

//       <button onClick={addTask}>
//         Add Task
//       </button>
//       <div className='task-list'>
//         {
//           tasks.map((item,index)=>(
//             <div className='task' key={index}>
//               <p>{item}</p>
//               <button onClick={()=> deleteTask(index)}>
//                 Delete
//               </button>
//             </div>
//           ))
//         }
//       </div>
//     </div>
//   );
// }
// export default App;



function App(){

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);
  const [view, setView] = useState("all");

  function addTask(){

    if(task === ""){
      alert("Please enter a task");
      return;
    }

    const newTask = {
      text: task,
      completed: false
    };

    setTasks([...tasks, newTask]);

    setTask("");
  }

  function deleteTask(index){

    const taskToDelete = tasks[index];
    setDeletedTasks([...deletedTasks, taskToDelete]);
    const updatedTasks = tasks.filter((_,i) => i !== index);
    setTasks(updatedTasks);
  }

  function toggleComplete(index){

    const updatedTasks = [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  }

  let displayedTasks = tasks;

  if (view === "completed") {
    displayedTasks = tasks.filter(task => task.completed);
  }

  if (view === "deleted") {
  displayedTasks = deletedTasks;
  }             
        

  return(

    <div className='container'>

      <h1>TODO App</h1>

      <div className="input-area">

        <input
          type="text"
          placeholder='Enter Task'
          value={task}
          onChange={(e)=> setTask(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <div className="filters">
        <button onClick={() => setView("all")}>All</button>
        <button onClick={() => setView("completed")}>Completed</button>
        <button onClick={() => setView("deleted")}>Deleted</button>
      </div>

      <div className='task-list'>

        {
          displayedTasks.map((item,index)=>(

            <div className='task' key={index}>

              <p className={item.completed ? "completed" : ""}>
                {item.text}
              </p>

              {view !== "deleted" && (
              <div>

                <button onClick={() => toggleComplete(index)}>Complete</button>

                <button onClick={() => deleteTask(index)}>Delete</button>

              </div>
              )}

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default App;