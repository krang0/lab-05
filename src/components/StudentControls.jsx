function StudentControls({ filter, setFilter, search, setSearch, sort, setSort }) {
  return (
    <div className="controls">
      <div className="filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`} 
          onClick={() => setFilter('all')}>
          All
        </button>
        <button 
          className={`filter-btn ${filter === 'pass' ? 'active' : ''}`} 
          onClick={() => setFilter('pass')}>
          Pass
        </button>
        <button 
          className={`filter-btn ${filter === 'fail' ? 'active' : ''}`} 
          onClick={() => setFilter('fail')}>
          Fail
        </button>
      </div>

      <input 
        className="input search" 
        placeholder="Search by name" 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button 
        className="btn sort-btn" 
        onClick={() => setSort(sort === 'high' ? 'low' : 'high')}>
        Sort: {sort === 'high' ? 'High -> Low' : 'Low -> High'}
      </button>
    </div>
  );
}

export default StudentControls;