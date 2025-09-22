import React,  {useState} from 'react';

// CHANGE THIS LINE:
export function DistancePanel() {

  const [searchRadius, setsearchRadius] = useState ("");
  const handleOptionChange = (event) => {
    setsearchRadius (event.target.value);
  };

  return (
    <div>
      <h3>Distance</h3>
      <label>
              <input
                type="radio"
                name="rdist" // All radio buttons in a group must have the same 'name'
                value="walking"
                checked={searchRadius === 'walking'} // Controlled component: checked state is tied to `selectedOption`
                onChange={handleOptionChange}
              />
              Walking
            </label>
            <br />

      <label>
              <input
                type="radio"
                name="rdist" // All radio buttons in a group must have the same 'name'
                value="Driving"
                checked={setsearchRadius === 'Driving'} // Controlled component: checked state is tied to `selectedOption`
                onChange={handleOptionChange}
              />
              Driving
            </label>

      <p>Search radius: {setsearchRadius}</p>
    </div>
  );
}
