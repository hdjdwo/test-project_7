import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainPage } from './components/MainPage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ProductPage } from './components/ProductPage';

const queryClient = new QueryClient()

function App() {
 return (
    <BrowserRouter>
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route path="/" element={<MainPage />} /> 
        
        <Route path="/product/:id" element={<ProductPage />} />
      </Routes>
      </QueryClientProvider>
    </BrowserRouter>
  );
}

export default App