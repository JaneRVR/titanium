import { BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Home from '@/pages/Home';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Home />
    </Router>
  )
}

export default App
