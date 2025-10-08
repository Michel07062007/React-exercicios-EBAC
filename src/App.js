import React, { useState } from 'react';
import './App.css';

function App() {
  // declarando as constantes
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  // fazendo a função do calculo
  const calcularIMC = (e) => {
    e.preventDefault();

    const alturaMetros = parseFloat(altura);
    const pesoKg = parseFloat(peso);

    // colocando condições
    if (!alturaMetros || !pesoKg || alturaMetros <= 0 || pesoKg <= 0) {
      alert('Por favor, insira valores válidos.');
      return;
    }

    // fazendo a constante do resultado
    const imcCalculado = pesoKg / (alturaMetros * alturaMetros);
    setImc(imcCalculado.toFixed(2));
    setClassificacao(classificarIMC(imcCalculado));
  };

  // fanzendo as possibilidades de respostas 
  const classificarIMC = (imc) => {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Sobrepeso';
    if (imc < 35) return 'Obesidade grau I';
    if (imc < 40) return 'Obesidade grau II';
    return 'Obesidade grau III';
  };

  // criando os elementos e o formulario
  return (
    <div className="App">
      <h1>Calculadora de IMC</h1>
      <form onSubmit={calcularIMC}>
        <div>
          <label>Altura (m):</label>
          <input
            type="number"
            step="0.01"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
          />
        </div>
        <div>
          <label>Peso (kg):</label>
          <input
            type="number"
            step="0.1"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
          />
        </div>
        <button type="submit">Calcular IMC</button>
      </form>

      {imc && (
        <div className="resultado">
          <h2>Resultado:</h2>
          <p><strong>IMC:</strong> {imc}</p>
          <p><strong>Classificação:</strong> {classificacao}</p>
        </div>
      )}
    </div>
  );
}

export default App;