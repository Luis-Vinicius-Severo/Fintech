import React from 'react';
import DateRange from './DateRange';
import Meses from './Meses';
import { useLocation } from 'react-router-dom';

const Header = () => {
  const [title, setTitle] = React.useState('Resumo');
  const location = useLocation();
  const showDateRange =
    location.pathname === '/' ||
    location.pathname === '/vendas' ||
    location.pathname.startsWith('/vendas/');

  React.useEffect(() => {
    if (location.pathname === '/') {
      setTitle('resumo');
      document.title = 'Fintech | Resumo';
    } else if (location.pathname === '/vendas') {
      setTitle('vendas');
      document.title = 'Fintech | Vendas';
    } else if (location.pathname === '/configuracoes') {
      setTitle('configurações');
      document.title = 'Fintech | Configurações';
    }
  }, [location]);

  return (
    <header className="mb">
      <div className={showDateRange ? 'daterange mb' : ''}>
        {showDateRange && <DateRange />}
        <h1 className="box bg-3">{title}</h1>
      </div>
      {showDateRange && <Meses />}
    </header>
  );
};

export default Header;
