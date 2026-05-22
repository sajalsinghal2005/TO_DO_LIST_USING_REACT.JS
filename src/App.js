import './App.css';
import Header from "./MyComponents/Header";
import { Todos } from "./MyComponents/Todos";
import { Footer } from "./MyComponents/Footer";
import React , {useState , useEffect} from 'react';
import { AddTodo } from './MyComponents/AddTodo';

function App() {
  let initTodo;
  if (localStorage.getItem("todos") === null) {
    initTodo = [];
  } else {
    initTodo = JSON.parse(localStorage.getItem("todos"));
  }

  const [todos, setTodos] = useState(initTodo);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const onDelete = (todo) => {
    setTodos(todos.filter((e) => {
      return e !== todo;
    }));
  };

  const onToggle = (todo) => {
    setTodos(
      todos.map((e) => {
        if (e === todo) {
          return { ...e, completed: !e.completed };
        }
        return e;
      })
    );
  };

  const addTodo = (title, desc) => {
    console.log("I am adding this todo", title, desc);
    let sno;
    if (todos.length === 0) {
      sno = 1;
    } else {
      sno = todos[todos.length - 1].sno + 1;
    }
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
      completed: false,
    };
    setTodos([...todos, myTodo]);
    console.log(myTodo);
  };

  const filteredTodos = todos.filter((todo) => {
    const titleMatch = todo.title ? todo.title.toLowerCase().includes(searchQuery.toLowerCase()) : false;
    const descMatch = todo.desc ? todo.desc.toLowerCase().includes(searchQuery.toLowerCase()) : false;
    return titleMatch || descMatch;
  });

  return (
    <div className="app-container">
      <Header title="MyTodoList" searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main className="content-container">
        <AddTodo addTodo={addTodo} />
        <Todos todos={filteredTodos} onDelete={onDelete} onToggle={onToggle} />
      </main>
      <Footer />
    </div>
  );
}

export default App;