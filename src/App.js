import './App.css';
import Button from "./components/Button.js";
import { useState, useEffect } from 'react';

function App() {
	const [ message, setMessage ] = useState("No message yet.");
	
	const handleClick = () => {
		fetch('http://localhost:8081/hello')
		.then(res => res.text())
		.then(text => setMessage(text))
		.catch(console.error);
	};

  	return (
    		<div className="App">
      			<header className="App-header">
        			<Button onClick={handleClick} children={"Click me!"} />
				<p>{message}</p>
      			</header>
    		</div>
  );
}

export default App;
