import logo from './logo.svg';
import './App.css';
import {DistancePanel} from './components/DistancePanel';
import {UserLocation} from './GPS/UserLocation';

function App() {

  return (
    <div className="App">
    <DistancePanel />
    <UserLocation /> {}
    </div>
  );
}

export default App;
