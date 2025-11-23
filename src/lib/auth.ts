import { supabase, isSupabaseConfigured } from './supabase';

export async function signIn(email: string, password: string) {
  if (!supabase) {
    throw new Error('Supabase não está configurado. Configure suas variáveis de ambiente.');
  }
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) throw error;
  return data;
}

export async function signOut() {
  if (!supabase) {
    throw new Error('Supabase não está configurado.');
  }
  
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentUser() {
  if (!supabase) return null;
  
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) throw error;
  return user;
}

export async function getUserProfile(userId: string) {
  if (!supabase) {
    throw new Error('Supabase não está configurado.');
  }
  
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) throw error;
  return data;
}

export async function isAdmin(userId: string) {
  const profile = await getUserProfile(userId);
  return profile.role === 'admin';
}
