const Pagination = ({ page, setPage }) => {
  return (
    <div className="flex justify-center gap-4 mt-6">
      <button
        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        className="px-4 py-2 bg-gray-300 rounded-lg"
      >
        Prev
      </button>

      <button
        onClick={() => setPage((prev) => prev + 1)}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
