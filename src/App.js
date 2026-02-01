import logo from './logo.svg';
import './App.css';
import {DistancePanel} from './components/DistancePanel';
import {UserLocation} from './GPS/UserLocation';
import {NearbySearch} from './components/NearbySearch';
import {BusinessRegistration} from './components/BusinessRegistration';

function App() {

  return (
    <div className="App">
    <NearbySearch />
    <BusinessRegistration />
    </div>
  );
}

export default App;
