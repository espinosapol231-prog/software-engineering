import { usersAPI } from './supabaseService';

/**
 * Initialize Supabase with demo accounts
 * This should be run once to set up the database with initial data
 */
export async function initializeDemoAccounts() {
  const demoAccounts = [
    {
      email: 'admin@schoolman.com',
      name: 'Admin User',
      role: 'admin' as const,
      phone: '+1234567890',
    },
    {
      email: 'user@school.edu',
      name: 'Demo User',
      role: 'user' as const,
      phone: '+0987654321',
    },
  ];

  const results = [];
  
  for (const account of demoAccounts) {
    // Check if user already exists
    const existing = await usersAPI.getUserByEmail(account.email);
    
    if (!existing.success || !existing.user) {
      // Create user if doesn't exist
      const result = await usersAPI.createUser(account);
      results.push({
        email: account.email,
        created: result.success,
        error: result.error,
      });
    } else {
      results.push({
        email: account.email,
        created: false,
        message: 'User already exists',
      });
    }
  }

  return results;
}
