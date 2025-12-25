import { useState } from 'react';

function StudentForm({ onAdd, students }) {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); 

    if (!name.trim()) {
      setError('Name cannot be empty');
      return;
    }

    const numericGrade = Number(grade);
    if (grade === '' || isNaN(numericGrade) || numericGrade < 0 || numericGrade > 100) {
      setError('Grade must be 0-100');
      return;
    }

    const exists = students.some(
      (s) => s.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (exists) {
      setError('Student already exists'); // 
      return;
    }

    onAdd({
      id: Date.now(), 
      name: name.trim(),
      grade: numericGrade,
    });

    setName('');
    setGrade('');
    setError('');
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="input input-grade"
        placeholder="Grade"
        type="number"
        value={grade}
        onChange={(e) => setGrade(e.target.value)}
      />
      <button className="btn" type="submit">Add</button>
      
      {error && <span className="form-error">{error}</span>}
    </form>
  );
}

export default StudentForm;