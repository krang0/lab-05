import { useState } from 'react';
import './styles/lab-styles.css';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import StudentControls from './components/StudentControls';

function App() {
  const initialStudents = [
    { id: 1, name: 'Ali', grade: 85 },
    { id: 2, name: 'Siti', grade: 72 },
    { id: 3, name: 'Rahim', grade: 55 },
  ];

  const [students, setStudents] = useState(initialStudents);

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('high'); 

  const addStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  const visibleStudents = students
    .filter((student) => {
      if (filter === 'pass') return student.grade >= 60;
      if (filter === 'fail') return student.grade < 60;
      return true; 
    })
    .filter((student) => {
      return student.name.toLowerCase().includes(search.toLowerCase());
    })
    .sort((a, b) => {
      if (sort === 'high') return b.grade - a.grade; 
      return a.grade - b.grade; 
    });

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>
      
      <StudentForm onAdd={addStudent} students={students} />
      
      <StudentControls 
        filter={filter} setFilter={setFilter}
        search={search} setSearch={setSearch}
        sort={sort} setSort={setSort}
      />
      
      <StudentList 
        students={visibleStudents} 
        onDelete={deleteStudent} 
        searchTerm={search} 
      />
    </div>
  );
}

export default App;