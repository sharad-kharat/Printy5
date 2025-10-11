import React from "react";

const DesignerDashboard = () => {
  const orders = [
    { id: 1, client: "WebCo", title: "Logo Design", status: "In Progress", amount: 8000 },
    { id: 2, client: "SocialKit", title: "Social Media Kit", status: "Awaiting Files", amount: 4000 },
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-white shadow rounded">₹42,500<br /><small>Cleared This Month</small></div>
        <div className="p-4 bg-white shadow rounded">2<br /><small>Active Orders</small></div>
        <div className="p-4 bg-white shadow rounded">5<br /><small>Unread Messages</small></div>
        <div className="p-4 bg-white shadow rounded">4.8⭐<br /><small>Overall Rating</small></div>
      </div>

      <h2 className="text-xl font-semibold mb-2">My Active Orders</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>Client</th><th>Project</th><th>Status</th><th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="text-center border-t">
              <td>{o.client}</td>
              <td>{o.title}</td>
              <td>{o.status}</td>
              <td>₹{o.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DesignerDashboard;
