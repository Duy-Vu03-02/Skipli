export enum IUserRole {
    Intructor = 'instructor',
    Student = "student"
}

export interface User {
    id: string;
    name: string;
    phone: string;
    email: string;
    role: IUserRole;
    address: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface IAddUser {
    name: string;
    phone: string;
    email: string;
    role: IUserRole;
    address: string;
}