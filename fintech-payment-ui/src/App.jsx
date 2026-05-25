
import React from "react";
import "./styles.css";

export default function App() {
  const transactions = [
    {
      id: "TXN-1001",
      user: "Rahul Sharma",
      amount: "₹1,250",
      method: "GPay",
      status: "Success",
    },
    {
      id: "TXN-1002",
      user: "Priya Verma",
      amount: "₹799",
      method: "CRED Pay",
      status: "Pending",
    },
    {
      id: "TXN-1003",
      user: "Arjun Rao",
      amount: "₹2,450",
      method: "UPI",
      status: "Failed",
    },
    {
  id: "TXN-1004",
  user: "Sneha Reddy",
  amount: "₹1,999",
  method: "PhonePe",
  status: "Success",
},
  ];

  return (
    <div className="container">
      <aside className="sidebar">
        <h1>PayFlow Admin</h1>
        <p>GPay + CRED Pay Dashboard</p>

        <nav>
          <button>Dashboard</button>
          <button>Transactions</button>
          <button>Users</button>
          <button>Analytics</button>
          <button>Settings</button>
        </nav>
      </aside>

      <main className="main">
        <header className="header">
          <div>
            <h2>Payment Dashboard</h2>
            <p>Manage GPay and CRED Pay transactions</p>
          </div>

          <div className="actions">
            <button className="primary">Add Payment</button>
            <button>Export Report</button>
          </div>
        </header>

        <section className="stats">
          <div className="card">
            <h3>Total Revenue</h3>
            <h1>₹4.8L</h1>
          </div>

          <div className="card">
            <h3>Transactions</h3>
            <h1>12,489</h1>
          </div>
          <div className="payment-box phonepe">
            <h2>PhonePe</h2>
            <h1>₹95,000</h1>
            <button>Test PhonePe Payment</button>
          </div>

          <div className="card">
            <h3>GPay Payments</h3>
            <h1>7,920</h1>
          </div>

          <div className="card">
            <h3>CRED Pay</h3>
            <h1>2,190</h1>
          </div>
        </section>

        <section className="payment-cards">
          <div className="payment-box dark">
            <h2>Google Pay</h2>
            <h1>₹2,75,000</h1>
            <button>Test GPay Payment</button>
          </div>

          <div className="payment-box purple">
            <h2>CRED Pay</h2>
            <h1>₹1,10,000</h1>
            <button>Test CRED Pay</button>
          </div>
        </section>

        <section className="table-card">
          <h2>Recent Transactions</h2>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{txn.id}</td>
                  <td>{txn.user}</td>
                  <td>{txn.amount}</td>
                  <td>{txn.method}</td>
                  <td>{txn.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
