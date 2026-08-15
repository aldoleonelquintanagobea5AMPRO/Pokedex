"use client";

import {useState, useEffect} from "react";
import styles from "./page.module.css";

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const API_URL = 'http://localhost:5048/PokeAPI';

  const fetchPokemons = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setPokemons(data);
  }

  const fetchPokemonDetalis = async (pokemonId) => {
    const response = await fetch(API_URL + "/" + pokemonId);
    const data = await response.json();
    setSelectedPokemon(data);
  }

  useEffect(() => {
    fetchPokemons();
  }, []);

  return (
    <div>
      <main className={styles.container}>
        {/* Título Superior */}
        <h1 className={styles.headerTitle}>Explorador de Pokémon</h1>

        {/* Estructura de Cuerpo (Sidebar + Contenido) */}
        <div className={styles.contentLayout}>

          {/* Panel Izquierdo (Menú de Filtros/Listado) */}
          <aside className={styles.sidebar}>
            {pokemons.map((pokemon) => (
              <div 
                key={pokemon.id} 
                className={styles.sidebarItem} 
                style={{cursor: "pointer"}} 
                onClick={() => fetchPokemonDetalis(pokemon.id)}>
                <strong>{pokemon.name}</strong>
              </div>
            ))}
          </aside>

          {/* Panel Derecho (Contenido) */}
          <section className={styles.mainContent}>

            {/* Fila Superior: Tarjeta pequeña (Sprite) + Tarjeta ancha (Información) */}
            <div className={styles.topCardsRow}>
              <div className={styles.card + " " + styles.imageCard}>
                <img src={'http://localhost:5048' + selectedPokemon?.imageURL} alt={selectedPokemon?.name} />
              </div>
              <div className={styles.card + " " + styles.bannerCard}>
                <h2>{selectedPokemon?.id} - {selectedPokemon?.name}</h2>
                <p>{selectedPokemon?.description}</p>
              </div>
            </div>

            {/* Fila Inferior: Tarjeta Ancha (Estadísticas / Movimientos) */}
            <div className={styles.card + " " + styles.bottomCard}>
              <h4>Tipo</h4>
              <p>{selectedPokemon?.type.join(', ') || "No especificado"}</p>
              <h4>Debilidad</h4>
              <p>{selectedPokemon?.weakness.join(', ') || "Ninguna"}</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
