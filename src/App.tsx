import React from 'react';
import Header from './components/Header';
import ItemList from './components/ItemList';

export default function App(): JSX.Element {
  return (
    <div className="app-root">
      <Header />
      <main className="container">
        <ItemList />
      </main>
    </div>
  );
}
