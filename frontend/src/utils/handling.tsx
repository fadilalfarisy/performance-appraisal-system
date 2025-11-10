import { message } from "antd";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.tz.setDefault("Asia/Jakarta");

export const dateFormat = "YYYY-MM-DD";

export const customDateTime = (date: string) => {
  return dayjs(date).add(7, "hour");
};

export const errorHandling = (error: any) => {
  console.log(error);
  if (error.data.error) {
    message.error(error.data.error);
  } else {
    message.error("Something error");
  }
};
