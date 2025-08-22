import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function GroupDetails() {
  const { groupId } = useParams();
  const [groupData, setGroupData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Use your real backend API URL
    fetch(`https://document-management-2adw.onrender.com/api/group/${groupId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch group details");
        return res.json();
      })
      .then((data) => {
        setGroupData(data);
      })
      .catch(() => {
        // fallback sample if backend not ready
        setGroupData({
          groupName: "RK Group",
          promoterName: "Raj Kumar",
          contactNo: "9876543210",
          email: "raj@example.com",
          dob: "1990-01-01",
          address: "Mumbai, India"
        });
      })
      .finally(() => setLoading(false));
  }, [groupId]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (!groupData) return <div className="p-4">No data found</div>;

  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{groupData.groupName}</h2>
      <div className="space-y-2">
        <p><strong>Promoter:</strong> {groupData.promoterName}</p>
        <p><strong>Contact:</strong> {groupData.contactNo}</p>
        <p><strong>Email:</strong> {groupData.email}</p>
        <p><strong>DOB:</strong> {groupData.dob}</p>
        <p><strong>Address:</strong> {groupData.address}</p>
      </div>
    </div>
  );
}
