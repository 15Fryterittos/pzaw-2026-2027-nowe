import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useState } from "react";

interface Guest {
  id: number;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}

interface GuestFormData {
  name: string;
  email: string;
  phone: string;
  ticketType: string;
}

interface Errors {
  name?: string;
  email?: string;
  phone?: string;
  ticketType?: string;
  places?: string;
}

const initialGuests: Guest[] = [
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

function validateEmail(email: string): boolean {
  if (email.includes("@") && email.includes(".")) {
    return true;
  } else {
    return false;
  }
}

function validatePhone(phone: string): boolean {
  let PhoneWithNothing = phone.replace(" ", "");

  if (PhoneWithNothing.startsWith("+48")) {
    PhoneWithNothing = PhoneWithNothing.replace("+48", "");
  }

  return PhoneWithNothing.length === 9 && !isNaN(Number(PhoneWithNothing));
}

function GuestItem({ guest, onDelete }: {
  guest: Guest;
  onDelete: (id: number) => void;
}) {

  const nameParts = guest.name.split(" ");

  return (
    <article className="list-group-item px-0 py-3">

      <div className="d-flex align-items-center gap-3">

        <div className="guest-avatar">
          {nameParts[0][0]}{nameParts[1][0]}
        </div>

        <div className="flex-grow-1">

          <div className="fw-semibold">
            {guest.name}
          </div>

          <div className="small text-secondary">
            {guest.email}
          </div>

          <div className="small text-secondary">
            {guest.phone}
          </div>

        </div>

        <div className="text-end">

          <span className={`badge ${
            guest.ticketType === "standard" ? "bg-primary" :
            guest.ticketType === "vip" ? "bg-warning text-dark" :
            guest.ticketType === "student" ? "bg-success" :
            guest.ticketType === "premium" ? "bg-danger" : "bg-info text-dark"}`}>

            {guest.ticketType}
          </span>

          <div className="mt-2">

            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
              onClick={() => onDelete(guest.id)}
            >
              Usuń
            </button>

          </div>

        </div>

      </div>

    </article>
  );
}

function GuestForm({ onAdd, availablePlaces }: {
  onAdd: (guest: GuestFormData) => void;
  availablePlaces: number;
}) {

  const [form, setForm] = useState<GuestFormData>({
    name: "",
    email: "",
    phone: "+48",
    ticketType: ""
  });

  const [errors, setErrors] = useState<Errors>({});
  const [validated, setValidated] = useState(false);

  function addGuest(event: React.FormEvent<HTMLFormElement>) {

    event.preventDefault();

    const newErrors: Errors = {};

    const nameParts = form.name.trim().split(" ").filter((onepartof) => onepartof !== "");

    if (form.name.trim() === "" || form.name.trim().length < 3 || nameParts.length < 2) {
      newErrors.name = "Podaj imię i nazwisko (minimum 3 znaki)";
    } else if (
      nameParts[0][0] !== nameParts[0][0].toUpperCase() ||
      nameParts[1][0] !== nameParts[1][0].toUpperCase()
    ) {
      newErrors.name = "Imię i nazwisko muszą zaczynać się wielką literą";
    }

    if (!validateEmail(form.email)) {
      newErrors.email = "Email musi zawierać znak '@' i kropkę ('.')";
    }

    if (!validatePhone(form.phone)) {
      newErrors.phone = "Numer telefonu musi zawierać 9 cyfr";
    }

    if (form.ticketType === "") {
      newErrors.ticketType = "Wybierz rodzaj biletu";
    }

    if (availablePlaces <= 0) {
      newErrors.places = "Przepraszamy, wszystkie miejsca zostały już zajęte!";
    }

    setErrors(newErrors);
    setValidated(true);

    if (Object.keys(newErrors).length === 0) {

      let phone = form.phone.replaceAll(" ", "");

      if (!phone.startsWith("+48")) {
        phone = "+48" + phone;
      }

      onAdd({
        name: form.name.trim(),
        email: form.email,
        phone: phone,
        ticketType: form.ticketType
      });

      setForm({
        name: "",
        email: "",
        phone: "+48",
        ticketType: ""
      });

      setErrors({});
      setValidated(false);
    }
  }

  return (
    <section className="card shadow-sm p-4">

      <h2 className="h5 fw-bold mb-3">
        Dodaj uczestnika
      </h2>

      <form onSubmit={addGuest}>

        <div className="mb-3">

          <label htmlFor="name" className="form-label">
            Imię i nazwisko:
          </label>

          <input
            type="text"
            id="name"
            className={`form-control ${validated ? errors.name ? "is-invalid" : "is-valid" : ""}`}
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
          />

          {errors.name && (
            <div className="invalid-feedback">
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
            className={`form-control ${validated ? errors.email ? "is-invalid" : "is-valid" : ""}`}
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
          />

          {errors.email && (
            <div className="invalid-feedback">
              {errors.email}
            </div>
          )}

        </div>

        <div className="mb-3">

          <label htmlFor="phoneNo" className="form-label">
            Numer telefonu:
          </label>

          <input
            type="tel"
            id="phoneNo"
            className={`form-control ${validated ? errors.phone ? "is-invalid" : "is-valid" : ""}`}
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
          />

          {errors.phone && (
            <div className="invalid-feedback">
              {errors.phone}
            </div>
          )}

        </div>

        <div className="mb-3">

          <label htmlFor="ticketType" className="form-label">
            Rodzaj biletu:
          </label>

          <select
            id="ticketType"
            className={`form-select ${validated ? errors.ticketType ? "is-invalid" : "is-valid" : ""}`}
            value={form.ticketType}
            onChange={(event) => setForm({ ...form, ticketType: event.target.value })}
          >
            <option value="">Wybierz bilet</option>
            <option value="standard">Standard</option>
            <option value="student">Student</option>
            <option value="vip">VIP</option>
            <option value="premium">Premium</option>
            <option value="speaker">Speaker</option>
          </select>

          {errors.ticketType && (
            <div className="invalid-feedback">
              {errors.ticketType}
            </div>
          )}

        </div>

        {errors.places && (
          <div className="alert alert-danger">
            {errors.places}
          </div>
        )}

        <button type="submit" className="btn btn-primary">
          Dodaj osobę
        </button>

      </form>

    </section>
  );
}

function App() {

  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [nextId, setNextId] = useState(4);

  const [searchText, setSearchText] = useState("");
  const [selectedTicketType, setSelectedTicketType] = useState("all");

  const maxGuests = 10;
  const availablePlaces = maxGuests - guests.length;

  const filteredGuests = guests.filter((guest) => {
    const SameName = guest.name.toLowerCase().includes(searchText.toLowerCase());
    const SameTicket = selectedTicketType === "all" || guest.ticketType === selectedTicketType;

    return SameName && SameTicket;
  });

  function addGuest(guest: GuestFormData) {

    setGuests([
      ...guests,
      {
        id: nextId,
        name: guest.name,
        email: guest.email,
        phone: guest.phone,
        ticketType: guest.ticketType
      }
    ]);

    setNextId(nextId + 1);
  }

  function deleteGuest(id: number) {
    setGuests(guests.filter((guest) => guest.id !== id));
  }

  return (
    <>
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            nazwsisko imię
          </span>
        </div>
      </nav>

      <main className="container pb-5">

        <div className="mb-4">

          <h1 className="h3 fw-bold">
            Zarządzanie uczestnikami
          </h1>

          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {guests.length} <span className="fs-6 text-secondary">/ {maxGuests}</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {availablePlaces}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">

                <span className={`badge fs-6 ${availablePlaces > 0 ? "bg-success" : "bg-danger"}`}>
                  {availablePlaces > 0 ? "Rejestracja otwarta" : "Brak miejsc"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">

          <div className="col-lg-4">

            {availablePlaces > 0 ? (
              <GuestForm
                onAdd={addGuest}
                availablePlaces={availablePlaces}/>
              ) : (
            <div className="alert alert-danger">
              Przepraszamy, wszystkie miejsca zostały już zajęte!
            </div>
            )}

          </div>

          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {guests.length} uczestników
                </span>

              </div>

              <div className="mb-3">

                <label htmlFor="search" className="form-label">
                  Wyszukaj uczestnika:
                </label>

                <input
                  type="text"
                  id="search"
                  className="form-control"
                  placeholder="Wpisz imię lub nazwisko..."
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                />

              </div>

              <div className="mb-3">

                <label htmlFor="filterTicket" className="form-label">
                  Filtruj według rodzaju biletu:
                </label>

                <select
                  id="filterTicket"
                  className="form-select"
                  value={selectedTicketType}
                  onChange={(event) => setSelectedTicketType(event.target.value)}>

                  <option value="all">Wszystkie</option>
                  <option value="standard">Standard</option>
                  <option value="student">Student</option>
                  <option value="vip">VIP</option>
                  <option value="premium">Premium</option>
                  <option value="speaker">Speaker</option>

                </select>

              </div>

              <div className="list-group list-group-flush">

                {filteredGuests.map((guest) => (
                  <GuestItem
                    key={guest.id}
                    guest={guest}
                    onDelete={deleteGuest}
                  />
                ))}

                {filteredGuests.length === 0 && (
                  <div className="text-center text-secondary py-4">
                    {guests.length === 0 ? "Brak uczestników." : "Nie znaleziono uczestników."}
                  </div>
                )}

              </div>

            </section>

          </div>

        </div>

        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  );
}

export default App;