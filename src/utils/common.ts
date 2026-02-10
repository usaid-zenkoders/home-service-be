// NestJS
import { HttpException, HttpStatus } from "@nestjs/common";

// NodeJS
import { randomUUID } from "node:crypto";

// Types
import { ACCESS_LEVEL, Result } from "src/types/common";

/**
 * @description Transforms given filename into a proper slug type text.
 * 1. lower case
 * 2. removes non-numeric, non-alphabetic values with spaces
 * 3. replaces space or spaces with a `-`
 * 4. file extension is preserved
 * @param {string} filename - May or may not contain file extension
 * @returns {string}
 */
export const createS3FileKey = (filename: string): string => {
  const indexOfLastDot = filename.lastIndexOf(".");

  const fileExtension = filename.substring(indexOfLastDot);

  const uniqueKey = randomUUID();

  const fileName = filename.substring(0, indexOfLastDot).toLowerCase();

  // Step 1: Extract substring and convert to lowercase
  let processedName = fileName.substring(0, indexOfLastDot).toLowerCase();

  // Step 2: Remove non-alphanumeric characters, keeping spaces
  processedName = processedName.replace(/[^a-z0-9\s]/g, "");

  // Step 3: Trim multiple spaces to one space
  processedName = processedName.replace(/\s+/g, " ");

  // Step 4: Replace all spaces with '-'
  processedName = processedName.trim().replace(/ /g, "-");

  if (indexOfLastDot !== -1) {
    return `${processedName}-${uniqueKey}${fileExtension}`;
  } else {
    return `${processedName}-${uniqueKey}`;
  }
};

/**
 * @description Validates if the time difference between two dates is at least 30 minutes.
 * @param startsAt
 * @param endsAt
 * @returns
 */
export function validateTimeDifference(startsAt: Date, endsAt: Date): boolean {
  const start = new Date(startsAt);
  const end = new Date(endsAt);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new HttpException("Invalid date format", HttpStatus.BAD_REQUEST);
  }

  const difference = end.getTime() - start.getTime();

  const THIRTY_MINUTES_IN_MS = 180_000_0;
  return difference >= THIRTY_MINUTES_IN_MS;
}

/**
 * @description Compares two access levels and returns the higher one.
 * @param {ACCESS_LEVEL} oldAccess
 * @param {ACCESS_LEVEL} newAccess
 * @returns {ACCESS_LEVEL}
 */
export const whichEverAccessIsHigher = (
  oldAccess: ACCESS_LEVEL,
  newAccess: ACCESS_LEVEL,
): ACCESS_LEVEL => {
  if (oldAccess === ACCESS_LEVEL.FULL || newAccess === ACCESS_LEVEL.FULL) {
    return ACCESS_LEVEL.FULL;
  }
  if (
    oldAccess === ACCESS_LEVEL.EDIT_ONLY ||
    newAccess === ACCESS_LEVEL.EDIT_ONLY
  ) {
    return ACCESS_LEVEL.EDIT_ONLY;
  }
  if (
    oldAccess === ACCESS_LEVEL.VIEW_ONLY ||
    newAccess === ACCESS_LEVEL.VIEW_ONLY
  ) {
    return ACCESS_LEVEL.VIEW_ONLY;
  }
  return ACCESS_LEVEL.NONE;
};

/**
 * @description Safely parses a JSON string into an object.
 * @param jsonString
 * @returns T
 */
export const safeParseJson = <T>(jsonString: string): Result<T> => {
  try {
    return [JSON.parse(jsonString), null];
  } catch (error) {
    return [null, error];
  }
};

export const sanitize = (data: any): any => {
  if (!data) return null;

  const sanitized = { ...data } as any;
  if ("password" in sanitized) delete sanitized.password;
  return sanitized;
};
