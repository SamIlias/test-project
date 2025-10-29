import {
  Builder,
  DatePicker,
  FeatureType,
  holidaysBelarus,
  ThemeColor,
  Views,
  WeekStartsOn,
} from 'sam-datepicker';
import type { CalendarConfig } from 'sam-datepicker';
import type { FC } from 'react';

type DatePickerProps = {
  theme: ThemeColor;
};

// Base DatePicker -----------------------------------------
const baseConfig: CalendarConfig = {
  view: Views.WEEKS,
  weekStartsOn: WeekStartsOn.MONDAY,
  initialDate: new Date(),
  minDate: null,
  maxDate: null,
  showWeekends: true,
  holidays: holidaysBelarus,
  features: [],
};

const baseBuilder = new Builder(baseConfig);
const baseCalendar = baseBuilder.createCalendar();

export const BasePicker: FC<DatePickerProps> = ({ theme }) => {
  const customDate = new Date(2025, 10, 3);

  const customCallback = (date: Date) => {
    console.log('Here the date for your application: ', date);
  };

  return (
    <DatePicker
      calendar={baseCalendar}
      customDate={customDate}
      customCallback={customCallback}
      theme={theme}
    />
  );
};

// with range DatePicker -----------------------------------------
const withRangeConfig: CalendarConfig = {
  view: Views.WEEKS,
  weekStartsOn: WeekStartsOn.MONDAY,
  initialDate: new Date(),
  minDate: null,
  maxDate: null,
  showWeekends: true,
  holidays: holidaysBelarus,
  features: [FeatureType.WITH_RANGE],
};

const withRangeBuilder = new Builder(withRangeConfig);
const withRangeCalendar = withRangeBuilder.createCalendar();

export const WithRangePicker: FC<DatePickerProps> = ({ theme }) => {
  const customDate = new Date(2025, 9, 20);

  const customCallback = (date: Date) => {
    console.log('Here the date for your application: ', date);
  };

  return (
    <DatePicker
      calendar={withRangeCalendar}
      customDate={customDate}
      customCallback={customCallback}
      theme={theme}
      showWeekendsCustom={true}
      showHolidaysCustom={true}
    />
  );
};

// with limits DatePicker -----------------------------------------
const withLimitsConfig: CalendarConfig = {
  view: Views.WEEKS,
  weekStartsOn: WeekStartsOn.SUNDAY,
  initialDate: new Date(),
  minDate: new Date(2025, 8, 20),
  maxDate: new Date(2025, 11, 20),
  showWeekends: true,
  holidays: holidaysBelarus,
  features: [FeatureType.WITH_DATE_LIMITS],
};

const withLimitsBuilder = new Builder(withLimitsConfig);
const withLimitsCalendar = withLimitsBuilder.createCalendar();

export const WithLimitsPicker: FC<DatePickerProps> = ({ theme }) => {
  const customDate = new Date(2025, 9, 20);

  const customCallback = (date: Date) => {
    console.log('Here the date for your application: ', date);
  };

  return (
    <DatePicker
      calendar={withLimitsCalendar}
      customDate={customDate}
      customCallback={customCallback}
      theme={theme}
      showWeekendsCustom={true}
      showHolidaysCustom={true}
    />
  );
};

// with tasks DatePicker -----------------------------------------
const withTasksConfig: CalendarConfig = {
  view: Views.WEEKS,
  weekStartsOn: WeekStartsOn.SUNDAY,
  initialDate: new Date(),
  minDate: null,
  maxDate: null,
  showWeekends: true,
  holidays: holidaysBelarus,
  features: [FeatureType.WITH_TASKS],
};

const withTasksBuilder = new Builder(withTasksConfig);
const withTasksCalendar = withTasksBuilder.createCalendar();

export const WithTasksPicker: FC<DatePickerProps> = ({ theme }) => {
  const customDate = new Date(2025, 9, 20);

  const customCallback = (date: Date) => {
    console.log('Here the date for your application: ', date);
  };

  return (
    <DatePicker
      calendar={withTasksCalendar}
      customDate={customDate}
      customCallback={customCallback}
      theme={theme}
      showWeekendsCustom={true}
      showHolidaysCustom={true}
    />
  );
};

// fully functional DatePicker -----------------------------------------
const config: CalendarConfig = {
  view: Views.WEEKS,
  weekStartsOn: WeekStartsOn.MONDAY,
  initialDate: new Date(),
  minDate: new Date(2025, 8, 20),
  maxDate: new Date(2025, 11, 20),
  showWeekends: true,
  holidays: holidaysBelarus,
  features: [FeatureType.WITH_DATE_LIMITS, FeatureType.WITH_RANGE, FeatureType.WITH_TASKS],
};

const builder = new Builder(config);
const calendar = builder.createCalendar();

export const FullDatePicker: FC<DatePickerProps> = ({ theme }) => {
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
      showWeekendsCustom={true}
      showHolidaysCustom={true}
    />
  );
};
