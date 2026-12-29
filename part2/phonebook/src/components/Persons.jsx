const Persons = ({ persons, filterName, handleDelete }) => {
  return (
    <>
      {persons
        .filter((person) =>
          person.name.toLowerCase().includes(filterName.toLowerCase()),
        )
        .map((person) => (
          <p key={person.id}>
            {person.name}: {person.number}
            <button onClick={() => handleDelete(person.id, person.name)}>
              delete
            </button>
          </p>
        ))}
    </>
  );
};

export default Persons;
