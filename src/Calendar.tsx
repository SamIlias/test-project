import {
  Builder,
  DatePicker,
  FeatureType,
  holidaysBelarus,
  ThemeColor,
  Views,
  WeekStartsOn,
} from '@sam/datepicker';
import type { CalendarConfig } from '@sam/datepicker/dist/core/types';
import type { FC } from 'react';

const config: CalendarConfig = {
  view: Views.WEEKS,
  weekStartsOn: WeekStartsOn.MONDAY,
  initialDate: new Date(),
  minDate: null,
  maxDate: null,
  showWeekends: true,
  holidays: holidaysBelarus,
  features: [FeatureType.WITH_RANGE, FeatureType.WITH_TASKS],
};

const builder = new Builder(config);
const calendar = builder.createCalendar();

type DatePickerProps = {
  theme: ThemeColor;
};

export const DatePickerComponent: FC<DatePickerProps> = ({ theme }) => {
  const customDate = new Date(2025, 10, 3);

  const customCallback = (date: Date) => {
    console.log('Here the date for your application: ', date);
  };

  return (
    <DatePicker
      calendar={calendar}
      customDate={customDate}
      customCallback={customCallback}
      theme={theme}
    />
  );
};
