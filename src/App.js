import Alertnotification from "./Component/Alertnotiication";
import { BrowserRouter, Routes, Route } from 'react-router-dom'




function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Routes>
        <Route path="/" element={<Alertnotification/>} />
        
      </Routes>
    </div>
  </BrowserRouter>  
  );
}

export default App;
