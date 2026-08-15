# Pokedex

Al tratarse de dos builds de desarrollo, realizar lo siguiente:

1. Ir a la rama 'master'.
2. Presionar 'Code' y en el menú desplegado presionar 'Descargar ZIP'.
3. Descomprimir el archivo y abrir ambas carpetas donde más guste.

Una vez instaladas las aplicaciones en el dispositivo:

1. En la carpeta de PokeAPI, ejecute el siguiente comando en la consola:

   dotnet watch

2. Una vez esté en ejecución, asegúrese en qué dirección se está comunicando la API:

   <img width="747" height="262" alt="image" src="https://github.com/user-attachments/assets/f54306f2-2205-45db-8860-80d41835b91b" />

3. En la carpeta 'frontend', tanto en 'app/page.js' como en 'app/add/page.js', asegúrese de que la dirección API_URL se encuentre en el puerto correcto. De lo contrario modifíquelo al puerto donde se comunica la API.

  app/page.js
  <img width="698" height="242" alt="image" src="https://github.com/user-attachments/assets/94e4dec4-d7b0-478a-b1bb-cce4418ae0d8" />

  app/add/page.js
  <img width="558" height="182" alt="image" src="https://github.com/user-attachments/assets/868e53bd-5457-42f5-b27f-b31fb287e66c" />


4. Una vez revisado eso, desde la carpeta 'frontend' ejecute la aplicación Pokedex:

   npm run dev

Así, el sistema podrá ejecutar con normalidad.
