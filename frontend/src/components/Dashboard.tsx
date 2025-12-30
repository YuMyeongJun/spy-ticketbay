import React, { useEffect, useState } from 'react';
import { TicketItem } from '../types';
import { getTickets } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Dashboard: React.FC = () => {
    const [tickets, setTickets] = useState<TicketItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState<string>("");

    const fetchData = async () => {
        const data = await getTickets();
        setTickets(data);
        setLastUpdated(new Date().toLocaleTimeString());
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, []);

    // Process data for chart (e.g., top 10 expensive or cheap?)
    // Let's show all prices.
    const chartData = tickets.map((t, index) => ({
        name: index, // t.title.substring(0, 10) + "...",
        price: parseInt(t.price.replace(/[^0-9]/g, "")),
        title: t.title
    }));

    return (
        <div className="container">
            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1>Ticketbay Monitor</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        <span className="live-indicator"></span>
                        Status: Monitoring active • Last updated: {lastUpdated}
                    </p>
                </div>
                <div>
                    <button className="btn" onClick={fetchData}>Refresh Now</button>
                </div>
            </div>

            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h3>Price Overview (Recent Listings)</h3>
                <div style={{ height: 300, width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                            <XAxis dataKey="name" stroke="#94a3b8" hide />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Bar dataKey="price" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.price > 300000 ? '#ef4444' : '#3b82f6'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="glass-card">
                <div className="flex justify-between items-center">
                    <h3>Detected Listings ({tickets.length})</h3>
                </div>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Listing Title</th>
                                <th>Price</th>
                                <th>Date Detected</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tickets.length === 0 ? (
                                <tr>
                                    <td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>
                                        {loading ? 'Bringing data...' : 'No tickets detected yet.'}
                                    </td>
                                </tr>
                            ) : (
                                tickets.map((ticket, i) => (
                                    <tr key={i}>
                                        <td style={{ fontWeight: 500 }}>{ticket.title}</td>
                                        <td>
                                            <span className={`price-tag ${parseInt(ticket.price) > 300000 ? 'high' : ''}`}>
                                                {parseInt(ticket.price.replace(/[^0-9]/g,"")).toLocaleString()} KRW
                                            </span>
                                        </td>
                                        <td style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                            {ticket.date.split('T')[1]?.split('.')[0] || ticket.date}
                                        </td>
                                        <td>
                                            <a href={ticket.link} target="_blank" rel="noreferrer" className="link-icon">
                                                Open ↗
                                            </a>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
