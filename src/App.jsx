
import './App.css';
import TempConvert from './tempconv';


function App() {
    return (
        <div className="App">
            <div className="converter-card">
                <h1 className="app-title">
                </h1>
                <h3 className="converter-title">
                    Converter
                </h3>
                <TempConvert/>
            </div>
        </div>
    );
}

export default App;