"use client";

import {useState, useEffect} from "react";

export default function AddPokemon(){
    const API_URL = 'http://localhost:5048/PokeAPI';

    const options1 = [ 
        'Acero', 
        'Agua', 
        'Bicho', 
        'Dragón', 
        'Eléctrico', 
        'Fantasma', 
        'Fuego', 
        'Hada', 
        'Hielo', 
        'Lucha', 
        'Normal', 
        'Planta', 
        'Psíquico', 
        'Roca', 
        'Siniestro', 
        'Tierra', 
        'Veneno',
        'Volador'
    ];

    const options2 = [ 
        'Acero', 
        'Agua', 
        'Bicho', 
        'Dragón', 
        'Eléctrico', 
        'Fantasma', 
        'Fuego', 
        'Hada', 
        'Hielo', 
        'Lucha', 
        'Normal', 
        'Planta', 
        'Psíquico', 
        'Roca', 
        'Siniestro', 
        'Tierra', 
        'Veneno',
        'Volador'
    ];

    const [selectedOptions1, setSelectedOptions1] = useState([]);
    const [selectedOptions2, setSelectedOptions2] = useState([]);

    const handleCheckbox1Change = (e) => {
        const value = e.target.value;
    
        if (e.target.checked) {
          // Si está marcado, lo añadimos al array
          setSelectedOptions1([...selectedOptions1, value]);
        } else {
          // Si se desmarca, lo filtramos para sacarlo del array
          setSelectedOptions1(selectedOptions1.filter((option) => option !== value));
        }
    };

    const handleCheckbox2Change = (e) => {
        const value = e.target.value;
    
        if (e.target.checked) {
          // Si está marcado, lo añadimos al array
          setSelectedOptions2([...selectedOptions2, value]);
        } else {
          // Si se desmarca, lo filtramos para sacarlo del array
          setSelectedOptions2(selectedOptions2.filter((option) => option !== value));
        }
    };

    const savePokemon = async (event) => {
        event.preventDefault();

        const formData = new FormData(event.target);

        try{
            const response = await fetch(API_URL, {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                alert('Pokemon guardado exitosamente en la Pokedex!');
                event.target.reset();
                setSelectedOptions1([]);
                setSelectedOptions2([]);
            }
        }catch(error){
            console.error('Error al guardar el pokemon:', error);
            alert('No se pudo conectar con el servidor de la Pokedex. Por favor, asegúrate de que el servidor esté corriendo y vuelve a intentarlo.');
        }
    }

    return(
        <form onSubmit={savePokemon} style={{ background: '#f9f9f9', padding: '15px', borderRadius: '5px' }}>
            <h3>Registrar pokemon</h3>
                
            <label>Nombre:</label>
            {/* El atributo 'name' debe coincidir EXACTAMENTE con lo que espera tu API de C# */}
            <input type="text" name="name" required style={{ display: 'block', width: '95%', marginBottom: '10px' }} />
                
            <label>Descripción</label>
            <input type="text" name="description" required style={{ display: 'block', width: '95%', marginBottom: '10px' }} />

            <label>Tipo</label>
            {options1.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="type"  // Asegúrate de que el nombre coincida con lo que espera tu API
                    id={`tipo-${option}`}
                    value={option}
                    checked={selectedOptions1.includes(option)}
                    onChange={handleCheckbox1Change}
                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor={`tipo-${option}`} className="text-sm text-gray-700">
                    {option}
                  </label>
                </div>
            ))}

            <label>Debilidad</label>
            {options2.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="weakness"  // Asegúrate de que el nombre coincida con lo que espera tu API
                    id={`debilidad-${option}`}
                    value={option}
                    checked={selectedOptions2.includes(option)}
                    onChange={handleCheckbox2Change}
                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <label htmlFor={`debilidad-${option}`} className="text-sm text-gray-700">
                    {option}
                  </label>
                </div>
            ))}
                
            <label>Imagen del pokemon</label>
            <input type="file" name="image" accept="image/*" style={{ display: 'block', marginBottom: '10px' }} />
                
            <button type="submit" style={{ background: '#28a745', color: 'white', padding: '10px 15px', border: 'none', cursor: 'pointer' }}>
                Guardar en la Pokedex
            </button>
        </form>
    )
}