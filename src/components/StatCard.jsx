export default function StatCard({ title, value, icon, bgColor }) {
    return (
      <div className="flex items-center p-4 bg-white rounded-lg shadow hover:shadow-md transition">
        {/* Icon container */}
        <div
          className="flex items-center justify-center w-12 h-12 rounded-lg text-white mr-4"
          style={{ background: bgColor }}
        >
          <i className={icon}></i>
        </div>
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="text-xl font-bold">{value}</h3>
        </div>
      </div>
    );
  }
  