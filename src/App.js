import logo   from './logo.svg';
import './App.css';
import Header from './components/Header';
import Hello from './components/Hello';
import Form from './components/Form';

function App()
{
     return (
          <div className="App">
              <Header />
              <Hello />
              <Form />
          </div>
     );
}

export default App;
