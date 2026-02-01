import { Router, Routes, Route } from 'react-router-dom'
import './App.css';
import Layout from './common/Layout';
import AllUsers from './components/users/AllUsers';
import AllTodos from './components/todos/AllTodos';
import AllPost from './components/posts/AllPosts';


function App() {
  return (
      <div className="App">
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route path='/post' element={<AllPost/>} />
            <Route path='/user' element={<AllUsers />} />
            <Route path='/todo' element={<AllTodos />} />
          </Route>
        </Routes>
      </div>
  );
}

export default App;