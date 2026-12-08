import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useState } from "react";

interface Character {
  name: string;
  race: string;
  characterClass: string;
  level: number;
  description: string;
  isPublic: boolean;
}

interface Errors {
  name?: string;
  race?: string;
  characterClass?: string;
  level?: string;
}

function App() {

  const [name, setName] = useState("");
  const [race, setRace] = useState("");
  const [characterClass, setCharacterClass] = useState("");
  const [level, setLevel] = useState(1);
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  const [errors, setErrors] = useState<Errors>({});
  const [character, setCharacter] = useState<Character | null>(null);

  function addCharacter(event: React.FormEvent<HTMLFormElement>) {

    event.preventDefault();

    const newErrors: Errors = {};

    if (name.trim().length < 3 || name.trim().length > 20) {
      newErrors.name = "Imię musi mieć od 3 do 20 znaków";
    }

    if (race === "") {
      newErrors.race = "Wybierz rasę";
    }

    if (characterClass === "") {
      newErrors.characterClass = "Wybierz klasę";
    }

    if (!Number.isInteger(level) || level < 1 || level > 100) {
      newErrors.level = "Poziom musi być liczbą całkowitą od 1 do 100";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {

      setCharacter({
        name: name,
        race: race,
        characterClass: characterClass,
        level: level,
        description: description,
        isPublic: isPublic
      });

    } else {
      setCharacter(null);
    }
  }

  return (
    <div className="container mt-4">

      <h1 className="text-center mb-4">Tworzenie postaci RPG</h1>

      <div className="card p-4 shadow-sm">

        <form onSubmit={addCharacter}>

          <div className="mb-3">

            <label htmlFor="name" className="form-label">
              Imię postaci:
            </label>

            <input
              type="text"
              id="name"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            {errors.name && (
              <div className="text-danger">
                {errors.name}
              </div>
            )}

          </div>

          <div className="mb-3">

            <label htmlFor="race" className="form-label">
              Rasa:
            </label>

            <select
              id="race"
              className={`form-select ${errors.race ? "is-invalid" : ""}`}
              value={race}
              onChange={(event) => setRace(event.target.value)}
            >
              <option value="">Wybierz rasę</option>
              <option value="Człowiek">Człowiek</option>
              <option value="Elf">Elf</option>
              <option value="Krasnolud">Krasnolud</option>
              <option value="Ork">Ork</option>
            </select>

            {errors.race && (
              <div className="text-danger">
                {errors.race}
              </div>
            )}

          </div>

          <div className="mb-3">

            <label htmlFor="characterClass" className="form-label">
              Klasa:
            </label>

            <select
              id="characterClass"
              className={`form-select ${errors.characterClass ? "is-invalid" : ""}`}
              value={characterClass}
              onChange={(event) => setCharacterClass(event.target.value)}
            >
              <option value="">Wybierz klasę</option>
              <option value="Wojownik">Wojownik</option>
              <option value="Mag">Mag</option>
              <option value="Łucznik">Łucznik</option>
            </select>

            {errors.characterClass && (
              <div className="text-danger">
                {errors.characterClass}
              </div>
            )}

          </div>

          <div className="mb-3">

            <label htmlFor="level" className="form-label">
              Poziom:
            </label>

            <input
              type="number"
              id="level"
              className={`form-control ${errors.level ? "is-invalid" : ""}`}
              value={level}
              min={1}
              max={100}
              onChange={(event) => setLevel(Number(event.target.value))}
            />

            {errors.level && (
              <div className="text-danger">
                {errors.level}
              </div>
            )}

          </div>

          <div className="mb-3">

            <label htmlFor="description" className="form-label">
              Opis postaci:
            </label>

            <textarea
              id="description"
              className="form-control"
              rows={4}
              maxLength={200}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />

            <small className="text-secondary">
              {description.length}/200 znaków
            </small>

          </div>

          <div className="form-check mb-3">

            <input
              type="checkbox"
              id="isPublic"
              className="form-check-input"
              checked={isPublic}
              onChange={(event) => setIsPublic(event.target.checked)}
            />

            <label htmlFor="isPublic" className="form-check-label">
              Postać publiczna
            </label>

          </div>

          <button type="submit" className="btn btn-primary">
            Utwórz postać
          </button>

        </form>

      </div>

      {character !== null && (

        <div className="card mt-4 p-4 shadow">

          <h2>{character.name}</h2>

          <p>Rasa: {character.race}</p>

          <p>Klasa: {character.characterClass}</p>

          <p>Poziom: {character.level}</p>

          <p>Opis: {character.description}</p>

          <span className={`badge ${character.isPublic ? "bg-success" : "bg-secondary"}`}>
            {character.isPublic ? "Publiczna" : "Prywatna"}
          </span>

        </div>

      )}

    </div>
  );
}

export default App;
