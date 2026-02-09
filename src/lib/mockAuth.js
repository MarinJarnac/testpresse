// Mock authentication utilities (placeholder until Supabase is integrated)

export const mockUsers = [
  {
    id: '1',
    email: 'admin@example.com',
    name: 'Admin User',
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    isAdmin: true,
    permissions: {
      canCreateNotes: true,
      canEditNotes: true,
      canDeleteNotes: true,
      canCreateEvents: true,
      canEditEvents: true,
      canDeleteEvents: true,
      canSendMessages: true,
      canAccessDrive: true
    }
  },
  {
    id: '2',
    email: 'user@example.com',
    name: 'Regular User',
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
    isAdmin: false,
    permissions: {
      canCreateNotes: true,
      canEditNotes: true,
      canDeleteNotes: false,
      canCreateEvents: true,
      canEditEvents: false,
      canDeleteEvents: false,
      canSendMessages: true,
      canAccessDrive: true
    }
  }
];

export const emailWhitelist = [
  'admin@example.com',
  'user@example.com',
  'teacher@example.com',
  'student@example.com'
];

export const getMockUser = (email) => {
  return mockUsers.find(user => user.email === email);
};

export const isEmailWhitelisted = (email) => {
  return emailWhitelist.includes(email);
};

export const mockGoogleLogin = (email) => {
  const user = getMockUser(email);
  if (user && isEmailWhitelisted(email)) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('isAuthenticated', 'true');
    return { success: true, user };
  }
  return { success: false, error: 'Email not whitelisted' };
};

export const mockLogout = () => {
  localStorage.removeItem('currentUser');
  localStorage.removeItem('isAuthenticated');
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem('currentUser');
  return userStr ? JSON.parse(userStr) : null;
};

export const isAuthenticated = () => {
  return localStorage.getItem('isAuthenticated') === 'true';
};