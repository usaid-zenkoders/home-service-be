// Common types that do not belong to any specific category.

// import { User } from 'src/modules/features/users/entities/user.entity'
import { AdminEntity } from "src/modules/features/admin/entities/admin.entity";
import { ObjectLiteral } from "typeorm";

export enum AuthorizationHeader {
  BEARER = "Bearer Authorization",
  BASIC = "Authorization",
}

export interface GenerateOTPOptions {
  digits: boolean;
  lowerCaseAlphabets: boolean;
  upperCaseAlphabets: boolean;
  specialChars: boolean;
}

export interface JWT {
  id: string;
  email?: string;
}

export interface AuthenticatedRequest<UserT = AdminEntity> extends Request {
  user: UserT;
}

export interface IMetaData {
  total: number;
  limit: number;
  skip: number;
}

export interface IResponse<T = never> {
  message: string;
  success: boolean;
  data?: T;
}

export interface IPaginatedResponse<T = never> {
  data?: T;
  meta: PaginationMeta;
}
export interface IPaginatedResponseWithSomeRawResult<T = never> {
  message: string;
  success: boolean;
  data?: T;
  raw?: ObjectLiteral;
  meta: IMetaData;
}

export enum ACCOUNT_ROLE {
  HOME_OWNER = "home_owner",
  ADMIN = "admin",
  SERVICE_PROVIDER = "service_provider",
}

export interface AllUsersFilteredRes {
  data: any[];
  meta: {
    total: number;
    limit: number;
    skip: number;
  };
}

export interface PaginationMeta {
  skip: number;
  take: number;
  total: number;
}
export interface BreadCrumbsData {
  propertyName: string;
  propertySpaceName: string;
  propertyFloorName: string | null;
  propertyFloorId: string | null;
  propertyItemName: string | null;
}

export interface sendInvite {
  success: boolean;
  message: string;
  data: {
    inviteIds: ObjectLiteral[];
    totalInviteesCount: number;
    ineligibleInviteesCount: number;
    invitesSentCount: number;
  };
}

export enum ACCESS_LEVEL {
  NONE = "none",
  VIEW_ONLY = "view_only",
  EDIT_ONLY = "edit_only",
  FULL = "full",
}
export enum DAYS_OF_WEEK {
  MONDAY = "Monday",
  TUESDAY = "Tuesday",
  WEDNESDAY = "Wednesday",
  THURSDAY = "Thursday",
  FRIDAY = "Friday",
  SATURDAY = "Saturday",
  SUNDAY = "Sunday",
}
export enum LISTING_CALENDARS_FOR {
  CALENDAR = "Calendar",
  EVENTS = "Events",
}

/**
 * @description Generic return type
 *
 * - If the operation is successful, return the data and null
 * - If the operation fails, return null and the error
 *
 * @param DT Data type to be returned
 * @returns [DT, null] | [null, Error]
 */
export type Result<DT = never, ET = Error> = [DT, null] | [null, ET];
