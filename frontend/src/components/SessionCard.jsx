function SessionCard({ session }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
      <h3 className="text-xl font-semibold mb-2">{session.title}</h3>
      <p className="text-gray-600 mb-2">Status: {session.status}</p>
      <div className="mb-2">
        <span className="text-gray-700">Tags: </span>
        {session.tags.map((tag, index) => (
          <span key={index} className="inline-block bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded mr-2">
            {tag}
          </span>
        ))}
      </div>
      <a
        href={session.json_file_url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:underline"
      >
        View JSON File
      </a>
    </div>
  );
}

export default SessionCard;