// app.js

// ✅ FINAL FIX: Import createClient directly from the CDN as an ES Module.
// This resolves all timing issues by making the library a hard dependency of this file.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// 🚀 YOUR LIVE SUPABASE PROJECT CREDENTIALS
const supabaseUrl = 'https://joiszwphwaiopffeqotx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpvaXN6d3Bod2Fpb3BmZmVxb3R4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1MzMxOTMsImV4cCI6MjA3OTEwOTE5M30.H-9aluiSJnpvC2uCjasz52zYtl1Vsz41hcuUp-TJF6M';

// ✅ This is now safe because createClient is imported in the line above.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// --- HELPER FUNCTION: Get Session and Redirect if needed ---
export async function checkAuthAndRedirect(isProtected = true, redirectUrl = 'login.html') {
    const { data: { session }, error } = await supabase.auth.getSession();

    if (error) {
        console.error('Error fetching session:', error.message);
        return null;
    }

    if (isProtected && !session) {
        console.log('No session found. Redirecting to login.');
        window.location.href = redirectUrl; 
        return null;
    }

    if (!isProtected && session) {
        console.log('Session found. Redirecting to admin panel.');
        window.location.href = 'admin.html'; 
        return null;
    }

    return session;
}


// --- AUTH FUNCTIONS ---

export async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
        options: {
            redirectTo: window.location.origin + '/admin.html' 
        }
    });

    if (error) {
        console.error('Login failed:', error.message);
        return { success: false, error: error.message };
    }
    return { success: true };
}

export async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
        console.error('Logout failed:', error.message);
    } else {
        window.location.href = 'login.html'; 
    }
}
