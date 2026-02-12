import React from 'react';

const Filters = ({
    searchTerm,
    onSearchChange,
    locationFilter,
    onLocationChange,
    typeFilter,
    onTypeChange,
    sortOrder,
    onSortChange
}) => {
    return (
        <div className="filters-container">
            <div className="search-wrapper">
                <input
                    type="text"
                    placeholder="Search mostly by job title..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="search-input"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>

            <div className="controls-wrapper">
                <div className="select-group">
                    <select
                        value={locationFilter}
                        onChange={(e) => onLocationChange(e.target.value)}
                        className="filter-select"
                    >
                        <option value="All">All Locations</option>
                        <option value="Remote">Remote</option>
                        <option value="On-site">On-site</option>
                    </select>

                    <select
                        value={typeFilter}
                        onChange={(e) => onTypeChange(e.target.value)}
                        className="filter-select"
                    >
                        <option value="All">All Types</option>
                        <option value="Internship">Internship</option>
                        <option value="Full-time">Full-time</option>
                    </select>
                </div>

                <button
                    onClick={onSortChange}
                    className={`sort-button ${sortOrder ? 'active' : ''}`}
                    title="Sort Alphabetically"
                >
                    Sort {sortOrder === 'asc' ? 'Z-A' : 'A-Z'}
                </button>
            </div>
        </div>
    );
};

export default Filters;
