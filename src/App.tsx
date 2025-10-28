import reactLogo from './assets/react.svg';
import './App.css';
import { DatePickerComponent } from './Calendar';
import { ThemeColor } from '@sam/datepicker';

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
        <div className="wrapper">
          <DatePickerComponent theme={ThemeColor.DARK} />
        </div>
        <div className="card2">
          <div className="wrapper">
            <DatePickerComponent theme={ThemeColor.LIGHT} />
          </div>
          <div className="wrapper">
            <DatePickerComponent theme={ThemeColor.DARK} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
