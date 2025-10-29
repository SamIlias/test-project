import reactLogo from './assets/react.svg';
import './App.css';
import { ThemeColor } from 'sam-datepicker';
import {
  BasePicker,
  FullDatePicker,
  WithLimitsPicker,
  WithRangePicker,
  WithTasksPicker,
} from './Calendars';

function App() {
  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Hello! It's the project for testing my DatePicker library</h1>

      <div className="card1">
        <div className="card2">
          <div className="wrapper">
            <h3>Base Picker (light)</h3>
            <BasePicker theme={ThemeColor.LIGHT} />
          </div>

          <div className="wrapper">
            <h3>With limits Picker (dark)</h3>
            <WithLimitsPicker theme={ThemeColor.DARK} />
          </div>
        </div>

        <div className="wrapper">
          <h3>Fully functional Picker (dark)</h3>
          <FullDatePicker theme={ThemeColor.DARK} />
        </div>

        <div className="card2">
          <div className="wrapper">
            <h3>With range Picker (light)</h3>
            <WithRangePicker theme={ThemeColor.LIGHT} />
          </div>

          <div className="wrapper">
            <h3>With tasks Picker (light)</h3>
            <WithTasksPicker theme={ThemeColor.LIGHT} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
