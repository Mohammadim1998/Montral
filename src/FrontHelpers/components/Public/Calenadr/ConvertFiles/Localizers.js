// import { format, parse, startOfWeek, getDay } from "date-fns";

// export const LatinLocalizer = () => {
//   return {
//     formats: {
//       timeGutterFormat: (date, culture, localizer) =>
//         localizer.format(date, "h:mm A", culture),
//       eventTimeRangeFormat: ({ start, end }, culture, localizer) =>
//         localizer.format(start, "h:mm A", culture) +
//         " - " +
//         localizer.format(end, "h:mm A", culture),
//       monthHeaderFormat: (date, culture, localizer) =>
//         localizer.format(date, "MMMM yyyy", culture),
//       dayRangeHeaderFormat: ({ start, end }, culture, localizer) =>
//         localizer.format(start, "MMMM dd, yyyy", culture) +
//         " - " +
//         localizer.format(end, "MMMM dd, yyyy", culture),
//     },
//     firstOfWeek: getDay(startOfWeek(new Date())),
//     parse: (value, format, culture) => {
//       // Use date-fns parse function
//       const parsed = parse(value, format, new Date(), { locale: culture });
//       if (isNaN(parsed.getTime())) {
//         return null;
//       }
//       return parsed;
//     },
//     format: (value, format, culture) => {
//       // Use date-fns format function
//       return format(value, format, { locale: culture });
//     },
//   };
// };
