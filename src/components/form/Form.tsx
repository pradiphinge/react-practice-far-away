const Form = ({ addItem }: { addItem: (formData: FormData) => void }) => {
  return (
    <form className="add-form" action={addItem}>
      <h3>What do you need for your 😍 trip?</h3>
      <select name="itemQuantity">
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option key={num} value={num}>
            {num}
          </option>
        ))}
      </select>
      <input type="text" placeholder="item..." name="itemName"></input>
      <button type="submit">Add</button>
    </form>
  );
};

export default Form;
