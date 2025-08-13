"use client";

export default function RoomCard({ room }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{room.name}</h3>
      <p className="text-gray-600 mb-1">Type: <span className="font-medium">{room.type}</span></p>
      <p className="text-gray-600 mb-1">Capacity: {room.capacity}</p>
      <p className="text-gray-600 mb-1">Available: {room.available ? "Yes" : "No"}</p>
      <p className="text-gray-600 mb-3">Hostel: {room.hostel}</p>
      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm">
        Apply Now
      </button>
    </div>
  );
}
