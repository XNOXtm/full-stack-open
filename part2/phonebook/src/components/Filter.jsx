const Filter = ({ handleInput }) => {
  return (
    <div>
      filter shown with: <input onChange={handleInput} />
    </div>
  );
};

export default Filter;
