import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface InvestorLead {
    fullName: string;
    email: string;
    message: string;
    timestamp: bigint;
    phoneNumber: string;
    investmentRange: InvestmentRange;
}
export interface Registration {
    area: string;
    role: Role;
    fullName: string;
    mobileNumber: string;
    email: string;
    timestamp: bigint;
}
export enum InvestmentRange {
    fiftyKToOneL = "fiftyKToOneL",
    tenLPlus = "tenLPlus",
    oneLToTenL = "oneLToTenL"
}
export enum Role {
    customer = "customer",
    deliveryPartner = "deliveryPartner",
    shopOwner = "shopOwner"
}
export interface backendInterface {
    getAllInvestorLeads(password: string): Promise<Array<InvestorLead>>;
    getAllRegistrations(password: string): Promise<Array<Registration>>;
    submitInvestorLead(fullName: string, email: string, phoneNumber: string, investmentRangeText: string, message: string): Promise<void>;
    submitRegistration(fullName: string, mobileNumber: string, email: string, roleText: string, area: string): Promise<void>;
}
