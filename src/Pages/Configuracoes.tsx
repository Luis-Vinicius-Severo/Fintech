import React from 'react';

export const Configuracoes = () => {
  return (
    <section className="configuracoes">
      <div className="flex mb">
        <div className="box">
          <h2 className="mb">Preferências do dashboard</h2>

          <label className="campo mb">
            Período inicial
            <select defaultValue="14">
              <option value="7">Últimos 7 dias</option>
              <option value="14">Últimos 14 dias</option>
              <option value="30">Últimos 30 dias</option>
            </select>
          </label>

          <label className="opcao mb">
            Exibir vendas com falha no gráfico
            <input type="checkbox" defaultChecked />
          </label>

          <label className="opcao">
            Exibir legenda do gráfico
            <input type="checkbox" defaultChecked />
          </label>
        </div>

        <div className="box">
          <h2 className="mb">Identificação</h2>

          <label className="campo mb">
            Nome de exibição
            <input type="text" name="nome" />
          </label>

          <label className="campo mb">
            Nome da empresa (opcional)
            <input type="text" name="empresa" />
          </label>

          <label className="campo">
            E-mail de contato (opcional)
            <input type="email" name="email" />
          </label>
        </div>
      </div>
      <div className="acoes">
        <button type="button">Restaurar padrões</button>
        <button type="button" className="salvar">
          Salvar configurações
        </button>
      </div>
    </section>
  );
};

export default Configuracoes;
