const JobCard = ({ job, searchTerm }) => {
    const getHighlightedText = (text, highlight) => {
        if (!highlight) return text;
        const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
        return (
            <span>
                {parts.map((part, i) =>
                    part.toLowerCase() === highlight.toLowerCase() ? (
                        <span key={i} className="highlight">{part}</span>
                    ) : (
                        part
                    )
                )}
            </span>
        );
    };

    return (
        <div className="job-card">
            <h3>
                {getHighlightedText(job.title, searchTerm)}
            </h3>
            <div className="details">
                <p className="company">{job.company}</p>
                <span className="dot">•</span>
                <p className="location">{job.location}</p>
            </div>
            <div className="tags">
                <span className={`badge ${job.type.toLowerCase()}`}>
                    {job.type}
                </span>
            </div>
        </div>
    );
};

export default JobCard;
