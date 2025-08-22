export default function Updates() {
    const updates = [
      { title: "System Maintenance", date: "01/Aug/2025" },
      { title: "New Feature Added", date: "25/Jul/2025" },
      { title: "Security Patch", date: "10/Jul/2025" },
    ];
  
    return (
      <div className="flex flex-col flex-1 w-full min-h-0">
        <h2 className="text-2xl font-bold mb-6">Updates</h2>
  
        {/* Updates Table */}
        <div className="bg-white rounded-lg shadow overflow-x-auto w-full flex-1">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="text-left py-3 px-4 font-semibold">Update Title</th>
                <th className="text-left py-3 px-4 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {updates.map((u, idx) => (
                <tr
                  key={idx}
                  className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-gray-100`}
                >
                  <td className="py-3 px-4 flex items-center gap-2">
                    <i className="fas fa-bell text-yellow-500 text-lg"></i>
                    {u.title}
                  </td>
                  <td className="py-3 px-4">{u.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }