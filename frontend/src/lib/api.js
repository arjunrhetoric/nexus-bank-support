const API_BASE = process.env.REACT_APP_API_URL || '/api';

export const api = {
  async getTickets() {
    const res = await fetch(`${API_BASE}/tickets`);
    if (!res.ok) throw new Error('Failed to fetch tickets');
    return res.json();
  },
  async createTicket(data) {
    const res = await fetch(`${API_BASE}/tickets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to create ticket');
    return res.json();
  },
  async updateTicket(id, data) {
    const res = await fetch(`${API_BASE}/tickets/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update ticket');
    return res.json();
  },
  async deleteTicket(id) {
    const res = await fetch(`${API_BASE}/tickets/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete ticket');
    return res.json();
  },
};
