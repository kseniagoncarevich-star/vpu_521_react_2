import logo   from './logo.svg';
import './App.css';
import Header from './components/Header';
import Hello from './components/Hello';
import Form from './components/Form';
import Range from './components/Range';

function App()
{
     return (
          <div className="App">
              <Header />
              <Hello />
              <Form />
              <Range />
          </div>
     );
}

export default App;
