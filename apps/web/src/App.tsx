import { useRickAndMortyCharacters, uceLogo } from "@repo/ui";
import Button from "./components/molecules/Button";

function App() {
  const { characters, loading, error, fetchCharacters } =
    useRickAndMortyCharacters();

  const handleClick = () => fetchCharacters();
  return (
    <div className="p-6 max-w-5xl mx-auto ">
      <img src={uceLogo} alt="UCE Logo" className="w-32 h-32 object-contain" />
      <div className="flex justify-center mb-6">
        <Button onClick={handleClick}>Cargar Personajes</Button>
      </div>
      {characters && (
        <>
          {loading && (
            <p className="text-center text-lg text-gray-500">
              Cargando personajes...
            </p>
          )}
          {error && (
            <p className="text-center text-red-500">
              Error al cargar los personajes: {error}
            </p>
          )}
          {!loading && !error && (
            <div className="mt-6">
              <h2 className="text-2xl font-bold mb-4 text-center">
                Personajes de Rick and Morty
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {characters.map((character) => (
                  <div
                    key={character.id}
                    className="border rounded-lg p-4 flex flex-col items-center bg-white shadow"
                  >
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-24 h-24 rounded-full object-cover mb-2"
                    />
                    <div className="font-semibold text-lg mb-1">
                      {character.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
