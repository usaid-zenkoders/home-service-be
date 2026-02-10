// // Google Calendar
// import { calendar_v3 } from '@googleapis/calendar'

// // Types
// import {
//     GoogleEventAttendeeResponseStatus,
//     GoogleEventStatus,
//     GoogleEventType,
//     GoogleEventVisibility,
//     IGoogleCalendarEvent,
//     IGoogleEventAttachment,
//     IGoogleEventAttendee,
// } from 'src/types/google/event.type'

// // Utils
// import { safeParseDateWithTimezone } from '../dates/safeParseDateWithTimezone'

// export const parseGoogleEvent = (event: calendar_v3.Schema$Event): IGoogleCalendarEvent | null => {
//     const starts = event.start?.date || event.start?.dateTime || null
//     if (!starts) {
//         return null
//     }
//     const startsAt = safeParseDateWithTimezone(starts, event.start?.timeZone)
//     if (
//         event?.kind === 'calendar#event' &&
//         event.id &&
//         // Only include confirmed or tentative events
//         (event.status === 'confirmed' || event.status === 'tentative') &&
//         startsAt
//     ) {
//         const ends = event.start?.date || event.start?.dateTime || null
//         const endsAt = ends ? safeParseDateWithTimezone(ends, event.end?.timeZone) : null
//         return {
//             etag: event.etag || null,
//             id: event.id,
//             status: event.status as GoogleEventStatus,
//             title: event.summary || null,
//             description: event.description || null,
//             startsAt: startsAt.toISOString(),
//             endsAt: endsAt?.toISOString() || startsAt.toISOString(),
//             gCreatorID: event.creator?.id || null,
//             gCreatorEmail: event.creator?.email || null,
//             gRepeatRule: event.recurrence?.[0] || null,
//             visibility: (event.visibility as GoogleEventVisibility | null) || GoogleEventVisibility.DEFAULT,
//             location: event.location || null,
//             created: event.created || null,
//             updated: event.updated || null,
//             eventType: event.eventType as GoogleEventType | GoogleEventType.DEFAULT,
//             googleCalendarId: event.organizer?.email || null,
//             creator: event.creator
//                 ? {
//                       id: event.creator?.id || null,
//                       email: event.creator?.email || null,
//                       displayName: event.creator?.displayName || null,
//                   }
//                 : null,
//             source: event.source
//                 ? {
//                       url: event.source.url || null,
//                       title: event.source.title || null,
//                   }
//                 : null,
//             attendees:
//                 event.attendees?.map(
//                     (attendee): IGoogleEventAttendee => ({
//                         email: attendee.email || null,
//                         id: attendee.id || null,
//                         optional: attendee.optional || null,
//                         organizer: attendee.organizer || null,
//                         resource: attendee.resource || null,
//                         responseStatus: (attendee.responseStatus as GoogleEventAttendeeResponseStatus) || null,
//                         additionalGuests: attendee.additionalGuests || null,
//                         comment: attendee.comment || null,
//                         displayName: attendee.displayName || null,
//                     }),
//                 ) || [],
//             attachments:
//                 event.attachments?.map(
//                     (attachment): IGoogleEventAttachment => ({
//                         fileId: attachment.fileId || null,
//                         fileUrl: attachment.fileUrl || null,
//                         iconLink: attachment.iconLink || null,
//                         mimeType: attachment.mimeType || null,
//                         title: attachment.title || null,
//                     }),
//                 ) || [],
//         }
//     }

//     return null
// }
