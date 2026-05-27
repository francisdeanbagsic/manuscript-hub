const API_BASE_URL = 'http://localhost:3000/api';

async function request(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
      ...options.headers,
    },
    ...options,
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const message = (data && data.error) || res.statusText;
    throw new Error(message);
  }

  return data;
}

export const api = {
  // Documents
  getDocuments: () => request('/documents'),
  getDocument: (id: string) => request(`/documents/${id}`),
  createDocument: (payload: Record<string, unknown>) =>
    request('/documents', { method: 'POST', body: JSON.stringify(payload) }),
  updateDocument: (id: string, payload: Record<string, unknown>) =>
    request(`/documents/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteDocument: (id: string) =>
    request(`/documents/${id}`, { method: 'DELETE' }),

  // Documents
  createDocumentWithFile: async (formData: FormData) => {
    const res = await fetch(`${API_BASE_URL}/documents`, {
      method: 'POST',
      headers: {
        'ngrok-skip-browser-warning': 'true',
      },
      body: formData,
    });

    const text = await res.text();
    const data = text ? JSON.parse(text) : null;

    if (!res.ok) {
      const message = (data && data.error) || res.statusText;
      throw new Error(message);
    }

    return data;
  },

  updateDocumentWithFile: async (id: string, formData: FormData) => {
    const res = await fetch(`${API_BASE_URL}/documents/${id}`, {
      method: 'PUT',
      headers: {
        'ngrok-skip-browser-warning': 'true',
      },
      body: formData,
    });

    const text = await res.text();
    const data = text ? JSON.parse(text) : null;

    if (!res.ok) {
      const message = (data && data.error) || res.statusText;
      throw new Error(message);
    }

    return data;
  },

  // Approvals
  getApprovals: () => request('/approvals'),
  createApproval: (payload: Record<string, unknown>) =>
    request('/approvals', { method: 'POST', body: JSON.stringify(payload) }),
  createApprovalWithFile: async (formData: FormData) => {
    const res = await fetch(`${API_BASE_URL}/approvals`, {
      method: 'POST',
      headers: {
        'ngrok-skip-browser-warning': 'true',
      },
      body: formData,
    });

    const text = await res.text();
    const data = text ? JSON.parse(text) : null;

    if (!res.ok) {
      const message = (data && data.error) || res.statusText;
      throw new Error(message);
    }

    return data;
  },
  updateApprovalStatus: (id: string, status: string) =>
    request(`/approvals/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  // Email
  sendEmail: (payload: { to: string; subject: string; text?: string; html?: string }) =>
    request('/email/send-email', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Auth
  adminLogin: (email: string, password: string) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  changeAdminEmail: (token: string, newEmail: string) =>
    request('/auth/change-email', {
      method: 'PUT',
      body: JSON.stringify({ token, newEmail }),
    }),
  changeAdminPassword: (token: string, currentPassword: string, newPassword: string) =>
    request('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify({ token, currentPassword, newPassword }),
    }),
  getAdminInfo: (token: string) =>
    fetch(`${API_BASE_URL}/auth/info`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'ngrok-skip-browser-warning': 'true',
      },
    }).then(res => res.json()),
};
