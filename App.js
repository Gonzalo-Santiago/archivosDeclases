import React, { useContext } from 'react';
import './App.css';

import Header from './components/Header/Header';
import Welcome from './components/Welcome/Welcome';
import TodoList from './components/TodoList/TodoList';
import ThemeSwitcher from './components/ThemeSwitcher/ThemeSwitcher'; // Asegúrate de que exista este componente
import { ThemeContext } from './context/ThemeContext'; // Asegúrate de que esté correctamente exportado

function App() {
  const { theme } = useContext(ThemeContext); // Consumimos el contexto

  return (
    <div className={`App ${theme}`}>
      <Header />
      <ThemeSwitcher /> {/* Añadimos el interruptor correctamente con mayúscula */}
      <main>
        <Welcome nombre="Usuario" />
        <Welcome nombre="Desarrollador" />
        <TodoList />
      </main>
    </div>
  );
}

export default App;
