import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AuthForm from './AuthForm';
import { useRouter } from 'next/navigation';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabaseClient';

// Mock dependencies
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

jest.mock('@/lib/supabaseClient', () => ({
  getSupabaseClient: jest.fn(),
  isSupabaseConfigured: true,
}));

describe('AuthForm', () => {
  const mockPush = jest.fn();
  const mockSupabase = {
    auth: {
      signInWithPassword: jest.fn(),
      signUp: jest.fn(),
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useRouter.mockReturnValue({ push: mockPush });
    getSupabaseClient.mockReturnValue(mockSupabase);
  });

  it('renders login form by default', () => {
    render(<AuthForm mode="login" />);
    expect(screen.getByRole('heading', { name: /connexion/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mot de passe/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /se connecter/i })).toBeInTheDocument();
    expect(screen.getByText(/pas encore de compte/i)).toBeInTheDocument();
  });

  it('renders signup form when mode is register', () => {
    render(<AuthForm mode="register" />);
    expect(screen.getByRole('heading', { name: /creer un compte/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /creer le compte/i })).toBeInTheDocument();
    expect(screen.getByText(/deja un compte/i)).toBeInTheDocument();
  });

  it('handles login submission successfully', async () => {
    mockSupabase.auth.signInWithPassword.mockResolvedValue({ error: null });

    render(<AuthForm mode="login" />);

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/mot de passe/i), { target: { value: 'password123' } });

    fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

    expect(screen.getByRole('button', { name: /en cours/i })).toBeDisabled();

    await waitFor(() => {
      expect(mockSupabase.auth.signInWithPassword).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
      expect(mockPush).toHaveBeenCalledWith('/dashboard');
    });
  });

  it('handles login error', async () => {
    const errorMessage = 'Invalid login credentials';
    mockSupabase.auth.signInWithPassword.mockResolvedValue({ error: { message: errorMessage } });

    render(<AuthForm mode="login" />);

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/mot de passe/i), { target: { value: 'wrongpassword' } });

    fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  it('handles signup submission successfully', async () => {
    mockSupabase.auth.signUp.mockResolvedValue({ error: null });

    render(<AuthForm mode="register" />);

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'new@example.com' } });
    fireEvent.change(screen.getByLabelText(/mot de passe/i), { target: { value: 'password123' } });

    fireEvent.click(screen.getByRole('button', { name: /creer le compte/i }));

    await waitFor(() => {
      expect(mockSupabase.auth.signUp).toHaveBeenCalledWith({
        email: 'new@example.com',
        password: 'password123',
      });
      expect(mockPush).toHaveBeenCalledWith('/auth/confirm');
    });
  });
});
