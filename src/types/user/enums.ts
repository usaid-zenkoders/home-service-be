/**
 * @description Role enum for `User` entity
 */
export enum GENDER {
    MALE = 'Male',
    FEMALE = 'Female',
    NON_BINARY = 'Non-binary',
    OTHER = 'Other',
    PREFER_NOT_TO_SAY = 'Prefer not to say',
}

/**
 * @description Ethnicity enum for `User` entity
 */
export enum ETHNICITY {
    Asian = 'Asian',
    BlackOrAfricanAmerican = 'Black or African American',
    HispanicOrLatino = 'Hispanic or Latino',
    NativeAmericanOrAlaskanNative = 'Native American or Alaskan Native',
    NativeHawaiianOrPacificIslander = 'Native Hawaiian or Pacific Islander',
    White = 'White',
    MiddleEasternOrNorthAfrican = 'Middle Eastern or North African',
    MixedOrMultiRacial = 'Mixed or Multi-Racial',
    Other = 'Other',
}

/**
 * @description Interests enum for `User` entity
 */
export enum INTERESTS {
    ARTS = 'Arts',
    BUSINESS = 'Business',
    EDUCATION = 'Education',
    ENGINEERING = 'Engineering',
    HEALTH = 'Health',
    LAW = 'Law',
    POLITICS = 'Politics',
    SCIENCE = 'Science',
    TECHNOLOGY = 'Technology',
    SPORTS = 'Sports',
    OTHER = 'Other',
}

export enum USER_ROLES {
    ORGANIZATION = 'Organization',
    USER = 'User',
}

export enum VERIFICATION_STEP {
    ACCOUNT_SETUP = 'Account Setup',
    EMAIL_VERIFICATION = 'Email Verification',
    PROFILE_SETUP = 'Profile Setup',
}

export enum USER_PROFILE_SETUP_STEP {
    PROFILE_CREATION_PART_ONE = 'Profile Creation - Step 1',
    PROFILE_CREATION_PART_TWO = 'Profile Creation - Step 2',
    COMPLETED = 'Completed',
}
export enum ORGANIZATION_PROFILE_SETUP_STEP {
    PROFILE_CREATION = 'Profile Creation',
    COMPLETED = 'Completed',
}
export enum ACCESS {
    PUBLIC = 'public',
    PRIVATE = 'private',
    INVITE_ONLY = 'invite only',
}

export enum MESSAGE_ACCESS {
    PUBLIC = 'public',
    PRIVATE = 'private',
}

export enum GRANTED_ACCESS {
    FOLLOWER = 'Follower',
    ADMIN = 'Admin',
}
