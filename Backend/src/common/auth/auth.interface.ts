export interface IAuthUser {
    id: number;
    username: string;
    phone: string;
    fullname?: string;
    email?: string;
    avatar?: string;
}

export interface ICreateAccessCodeRequest {
    phone: string;
}

export interface IValidateAccessCodeRequest {
    phone: string;
    accessCode: string;
}

export interface ILoginByAccountRequest {
    phone: string;
    password: string;
}

export interface AuthCode {
    id: string;
    identifier: string;    
    accessCode: string;    
    type: 'sms' | 'email'; 
    expiresAt: Date;       
    createdAt: Date;
}