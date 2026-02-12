import { useState, useMemo } from 'react'
import './App.css'
import { jobs } from './data/jobs'
import JobCard from './components/JobCard'
import Filters from './components/Filters'

function App() {
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("All")
  const [typeFilter, setTypeFilter] = useState("All")
  const [sortOrder, setSortOrder] = useState(null)

  const filteredJobs = useMemo(() => {
    let result = jobs.filter(job => {
      const matchSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase())
      const matchLocation = locationFilter === "All" || job.location === locationFilter
      const matchType = typeFilter === "All" || job.type === typeFilter
      return matchSearch && matchLocation && matchType
    })

    if (sortOrder) {
      result.sort((a, b) => {
        return sortOrder === 'asc'
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title)
      })
    }
    return result
  }, [searchTerm, locationFilter, typeFilter, sortOrder])

  const handleSortChange = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')
  }

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <h1>Job Board</h1>
          <p>Find your dream role today.</p>
        </div>
      </header>

      <main className="main-content">
        <Filters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          locationFilter={locationFilter}
          onLocationChange={setLocationFilter}
          typeFilter={typeFilter}
          onTypeChange={setTypeFilter}
          sortOrder={sortOrder}
          onSortChange={handleSortChange}
        />

        <div className="jobs-grid">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <JobCard key={job.id} job={job} searchTerm={searchTerm} />
            ))
          ) : (
            <div className="no-results">
              <p>No jobs found matching your criteria.</p>
              <button
                className="clear-btn"
                onClick={() => {
                  setSearchTerm("")
                  setLocationFilter("All")
                  setTypeFilter("All")
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
