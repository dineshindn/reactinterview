export interface LoginData {
    email: string;
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
    role: string;
    phone?: string;
    address?: string | null;    
    city?: string | null;
    state?: string | null;
    zip?: string | null;
    country?: string | null;
    taxId?: string | null;
    taxRate?: number; 
}