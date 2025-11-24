

import './App.css';
import AlertB from './Composants/AlertB';
import CartesB from './Composants/CartesB';
import NavB from './Composants/NavB';




function App() {
  var ji={display:'flex', justifyContent:'space-around',backgroundColor:'pink'}
  return (
    <div>
    
   <NavB/>
   <AlertB/>
   <div style={ji}>
    <CartesB/>
    <CartesB/>
    <CartesB/>
   </div>
    
    </div>
  );
}

export default App;
