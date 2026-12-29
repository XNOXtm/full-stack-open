import { useState, useEffect } from "react";
import Filter from "./components/Filter";
import PersonForm from "./components/PersonForm";
import Persons from "./components/Persons";
import contactService from "./services/contact";
import Notification from "./components/Notification";

const App = () => {
  const [persons, setPersons] = useState(null);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [filterName, setFilterName] = useState("");
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("notification");

  useEffect(() => {
    contactService.getAll().then((initialContacts) => {
      setPersons(initialContacts);
    });
  }, []);

  if (!persons) {
    return null;
  }

  const handleNameInput = (event) => {
    setNewName(event.target.value);
  };

  const handleNumberInput = (event) => {
    setNewNumber(event.target.value);
  };

  const handleFilterInput = (event) => {
    setFilterName(event.target.value);
  };

  const handleNotification = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage(null);
    }, 2500);
  };

  const addName = (event) => {
    event.preventDefault();

    const existingPerson = persons.find((person) => person.name === newName);

    if (existingPerson) {
      if (
        window.confirm(
          `${newName} is already added to phonebook, replace the old number with the new one?`,
        )
      ) {
        const updatedObject = { ...existingPerson, number: newNumber };
        contactService
          .update(existingPerson.id, updatedObject)
          .then((returnedContact) => {
            setPersons(
              persons.map((person) =>
                person.id === existingPerson.id ? returnedContact : person,
              ),
            );
            handleNotification(
              `Updated ${newName}'s phonenumber`,
              "notificaiton",
            );
            setNewName("");
            setNewNumber("");
          })
          .catch((error) => {
            setPersons(persons.filter((n) => n.name !== newName));
            handleNotification(
              `Information of '${newName}' is already been deleted from server`,
              "error",
            );
            console.log(error);
          });
      }
      return;
    }

    const newObject = {
      name: newName,
      number: newNumber,
    };

    contactService.create(newObject).then((returnedContact) => {
      setPersons(persons.concat(returnedContact));
      handleNotification(
        `Added ${returnedContact.name} to phonebook`,
        "notification",
      );
      setNewName("");
      setNewNumber("");
    });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Delete ${name} ?`)) {
      contactService
        .remove(id)
        .then(() => {
          setPersons(persons.filter((person) => person.id !== id));
          handleNotification(`Removed ${name} from phonebook`, "notification");
        })
        .catch((error) => {
          setPersons(persons.filter((person) => person.id !== id));
          handleNotification(
            `Information of '${name}' is already been deleted from server`,
            "error",
          );
          console.log(error);
        });
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message} type={messageType} />
      <Filter handleInput={handleFilterInput} />

      <h2>add a new</h2>
      <PersonForm
        handleSubmit={addName}
        newName={newName}
        handleNameInput={handleNameInput}
        newNumber={newNumber}
        handleNumberInput={handleNumberInput}
      />

      <h2>Numbers</h2>
      <Persons
        persons={persons}
        filterName={filterName}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default App;
