import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './Components/Header';
import Sidenav from './Components/Sidenav';
import { DataContextProvider } from './Context/DataContext';
import Resumo from './Pages/Resumo';
import Vendas from './Pages/Vendas';
import './Style.css';
import Venda from './Pages/Venda';
import Configuracoes from './Pages/Configuracoes';

function App() {
  return (
    <BrowserRouter>
      <DataContextProvider>
        <div className="container">
          <Sidenav />
          <main>
            <Header />
            <Routes>
              <Route path="/" element={<Resumo />}></Route>
              <Route path="/vendas" element={<Vendas />}></Route>
              <Route path="/vendas/:id" element={<Venda />}></Route>
              <Route path="/Configuracoes" element={<Configuracoes />}></Route>
            </Routes>
          </main>
        </div>
      </DataContextProvider>
    </BrowserRouter>
  );
}

export default App;
