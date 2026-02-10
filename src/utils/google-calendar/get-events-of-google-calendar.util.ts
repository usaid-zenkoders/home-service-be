// // Google Calendar
// import { calendar_v3 } from '@googleapis/calendar'

// // Entities
// import { User } from 'src/modules/features/users/entities/user.entity'

// /**
//  *
//  * @description get events of a google calendar
//  *
//  * Handles next page token, and returns all events of a calendar.
//  */
// export const getEventsOfGoogleCalendar = async (
//     calendarId: string,
//     calendarClient: calendar_v3.Calendar,
//     user: User,
//     eventsIDs?: string[],
// ): Promise<calendar_v3.Schema$Event[]> => {
//     const events: calendar_v3.Schema$Event[] = []

//     let pageToken: string | null = null
//     do {
//         const data: calendar_v3.Schema$Events = (
//             await calendarClient.events.list({
//                 calendarId,
//                 maxResults: 2500,
//                 quotaUser: user.id,
//                 pageToken: pageToken || undefined,
//                 showDeleted: true,
//             })
//         ).data

//         pageToken = data.nextPageToken || null

//         events.push(...(data.items || []))
//     } while (pageToken)

//     if (eventsIDs) {
//         return events.filter(event => event.id && eventsIDs.includes(event.id))
//     }

//     return events
// }
