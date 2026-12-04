import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from "react";

interface initialGuests {
  id?: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}

interface Errors {
  name?: string;
  email?: string;
  ticketType?: string;
  phone?: string;
}

const initialGuests: initialGuests[] = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];


function App() {

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [ticketType, setTicketType] = useState("");

    const [phone, setPhone] = useState("");

    const [character, setCharacter] = useState<initialGuests | null>(null);

    const [errors, setErrors] = useState<Errors>({});

    function addCharacter(event: React.FormEvent<HTMLFormElement>) {

    event.preventDefault();

    const newErrors: Errors = {};

    if (name.trim().length < 3 || name.trim().length > 20) {
      newErrors.name = "Imię musi mieć od 3 do 20 znaków";
    }

    if (name === "") {
      newErrors.name = "Pole nie może być puste";
    }

    if (email === "") {
      newErrors.email = "Podaj email!";
    }

    if (!email.includes("@")) {
      newErrors.email = "Email musi zawierać znak '@'";
    }

    if (ticketType === "") {
      newErrors.ticketType = "Wybierz rodzaj biletu";
    }

    if (phone.trim().length < 9 || phone.trim().length > 12) {
      newErrors.phone = "Nr telefonu musi zawierac 9 znakow (lub 12 z nr kierunkowym)";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {

      setCharacter({
        name: name,
        email: email,
        ticketType: ticketType,
        phone: phone,
      });

    } else {
      setCharacter(null);
    }
  }

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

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

            {/* Jeśli istnieje błąd name, wyświetlamy komunikat. */}
            {errors.name && (
              <div className="text-danger">
                {errors.name}
              </div>
            )}

          </div>


          <div className="mb-3">

            <label htmlFor="email" className="form-label">
              Email:
            </label>

             <input
              type="text"
              id="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}

              value={email}

              onChange={(event) => setEmail(event.target.value)}
            />

            {errors.email && (
              <div className="text-danger">
                {errors.email}
              </div>
            )}

          </div>

          <div className="mb-3">

            <label htmlFor="phone" className="form-label">
              Numer Telefonu:
            </label>

            <input
              type="string"
              id="phone"
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}

              value={phone}

              min={0}
              max={100000000000}

              onChange={(event) => setPhone(event.target.value)}
            />

            {errors.phone && (
              <div className="text-danger">
                {errors.phone}
              </div>
            )}

          </div>



          <div className="mb-3">

            <label htmlFor="ticketType" className="form-label">
              ticketType:
            </label>

            <select
              id="ticketType"
              className={`form-select ${errors.ticketType ? "is-invalid" : ""}`}
              value={ticketType}

              onChange={(event) => setTicketType(event.target.value)}
            >
                <option>Wszystkie bilety</option>
                <option>Standard</option>
                <option>Student</option>
                <option>VIP</option>
                <option>Premium</option>
                <option>Speaker</option>
            </select>

            {errors.ticketType && (
              <div className="text-danger">
                {errors.ticketType}
              </div>
            )}

          </div>

          <button type="submit" className="btn btn-primary">
            Dodaj osobe
          </button>

        </form>
        </section>
        </div>

        


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">          

                {/* <!-- GUEST 1 --> */}
                <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      AK
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Anna Kowalska
                      </div>
                      <div className="small text-secondary">
                        anna@example.com
                      </div>
                      <div className="small text-secondary">
                        501123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        Standard
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>


                {/* <!-- GUEST 2 --> */}
                <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      JN
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Jan Nowak
                      </div>
                      <div className="small text-secondary">
                        jan@example.com
                      </div>
                      <div className="small text-secondary">
                        602123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-warning text-dark">
                        VIP
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>


                {/* <!-- GUEST 3 --> */}
                <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      MW
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        Maria Wiśniewska
                      </div>
                      <div className="small text-secondary">
                        maria@example.com
                      </div>
                      <div className="small text-secondary">
                        603123456
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-success">
                        Student
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>
                
                {character !== null && (

                  <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      HA
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        {character.name}
                      </div>
                      <div className="small text-secondary">
                        {character.email}
                      </div>
                      <div className="small text-secondary">
                        {character.phone}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-warning text-dark">
                        {character.ticketType}
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>

                )}

              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
