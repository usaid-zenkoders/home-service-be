// import { ACCESS } from 'src/types/user/enums'

// /**
//  *
//  * @description Converts the Google Event Visibility to the Calendar Access
//  *
//  * "default" - Uses the default visibility for events on the calendar. This is the default value.
//  *
//  * "public" - The event is public and event details are visible to all readers of the calendar.
//  *
//  * "private" - The event is private and only event attendees may view event details.
//  *
//  * "confidential" - The event is private. This value is provided for compatibility reasons.
//  *
//  * @param visibility
//  * @returns
//  */
// export const convertVisibilityToAccess = (visibility: string): ACCESS => {
//     switch (visibility) {
//         case 'default':
//             return ACCESS.PUBLIC
//         case 'public':
//             return ACCESS.PUBLIC
//         case 'private':
//             return ACCESS.PRIVATE
//         case 'confidential':
//             return ACCESS.PRIVATE
//         default:
//             return ACCESS.PUBLIC
//     }
// }
