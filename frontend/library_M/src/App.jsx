import { BrowserRouter } from 'react-router-dom'
import MainRoutes from '@/Routes/MainRoutes'

function App() {
  return (
   <div>
      <BrowserRouter>
        <MainRoutes />
      </BrowserRouter>
    </div>
  )
}

export default App;




















// import
// import './App.css';
// import { useEffect, useState } from 'react';

// function App() {
//   const [endpoints, setEndpoints] = useState({});
//   const API_ROOT = import.meta.env.VITE_API_URL;

//   useEffect(() => {
//     fetch(API_ROOT)
//       .then(res => res.json())
//       .then(data => setEndpoints(data))
//       .catch(err => console.error('Failed to fetch API root:', err));
//   }, []);

//   return (
//   );
// }

// export default App;