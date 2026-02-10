// // Entities
// import { Calendar } from 'src/modules/features/calendars/entities/calendar.entity'

// // Types
// import { IGoogleCalendar } from 'src/types/google/calendar.type'

// export const isCalendarUpdated = (newCalendar: IGoogleCalendar, originalCalendar: Calendar): boolean => {
//     const newTitle =
//         newCalendar.summary ||
//         newCalendar.summaryOverride ||
//         newCalendar.description?.slice(0, 20) ||
//         'Untitled Google Calendar'
//     const newDescription = newCalendar.description || newCalendar.summaryOverride || ''

//     if (
//         originalCalendar.title !== newTitle ||
//         originalCalendar.description !== newDescription ||
//         originalCalendar.gcEtag !== newCalendar.etag ||
//         originalCalendar.gcTimeZone !== newCalendar.timezone ||
//         originalCalendar.gcBGColor !== newCalendar.backgroundColor ||
//         originalCalendar.gcFGColor !== newCalendar.foregroundColor
//     ) {
//         return true
//     }

//     return false
// }
