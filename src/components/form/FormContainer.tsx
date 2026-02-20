import Form from "./Form";

const FormContainer = ({
  addItem,
}: {
  addItem: (formData: FormData) => void;
}) => {
  return (
    <div>
      <Form addItem={addItem} />
    </div>
  );
};

export default FormContainer;
