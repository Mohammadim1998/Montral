import moment from "moment";

export const FinalMomentGregorian = () => {
  moment.locale("en-GB");

  return { moment };
};

export const FinalFormatGregorian = {
  dateFormat: "YYYY/MM/DD",
};
