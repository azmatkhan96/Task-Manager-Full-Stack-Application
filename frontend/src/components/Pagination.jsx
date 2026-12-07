function Pagination({ pagination, onPageChange }) {
    if (!pagination || pagination.last_page <= 1) {
        return null;
    }

    return (
        <div className="pagination">
            <button
                disabled={!pagination.prev_page_url}
                onClick={() => onPageChange(pagination.current_page - 1)}
            >
                Previous
            </button>

            <span>
                Page {pagination.current_page} of {pagination.last_page}
            </span>

            <button
                disabled={!pagination.next_page_url}
                onClick={() => onPageChange(pagination.current_page + 1)}
            >
                Next
            </button>
        </div>
    );
}

export default Pagination;
