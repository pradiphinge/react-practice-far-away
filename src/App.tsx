import HeaderContainer from "./components/header/HeaderContainer";
import FormContainer from "./components/form/FormContainer";
import PackageList from "./components/packagelist/PackingList";
import StatsContainer from "./components/stats/StatsContainer";
import { useState } from "react";

export type ItemType = {
  id: number;
  description: string;
  quantity: number;
  isPacked: boolean;
};
function App() {
  /**States */
  const [items, setItems] = useState<ItemType[]>([]);

  /** Functions */
  const addItem = (formData: FormData) => {
    // event.preventDefault();
    // const formData = new FormData(event);

    const itemDescription = formData.get("itemName") as string;
    const itemQuantity = formData.get("itemQuantity") as string;
    if (!itemDescription) return;

    const foundItem = items.find(
      (item) => item.description.toLowerCase() == itemDescription.toLowerCase(),
    );

    if (!foundItem) {
      const ids = items.map((item) => item.id).sort();
      const newId = items.length > 0 ? ids[ids.length - 1] + 1 : 1;
      const copiedItems = [...items];
      copiedItems.push({
        id: newId,
        description: itemDescription,
        quantity: +itemQuantity,
        isPacked: false,
      });
      setItems(copiedItems);
    } else {
      const quantityToAdd = +itemQuantity;

      const updateItems = items.map((item) => {
        if (item.id === foundItem.id) {
          return {
            ...foundItem,
            quantity: foundItem.quantity + quantityToAdd,
          };
        } else {
          return item;
        }
      });
      setItems(updateItems);
    }
  };

  const deleteItem = (id: number) => {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
  };

  const handleIsPacked = (id: number) => {
    const updatedItems = items.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          isPacked: !item.isPacked,
        };
      } else {
        return item;
      }
    });
    setItems(updatedItems);
  };
  return (
    <div className="app">
      <HeaderContainer />

      <FormContainer addItem={addItem} />

      <PackageList
        items={items}
        deleteItem={deleteItem}
        handleIsPacked={handleIsPacked}
      />

      <StatsContainer items={items} />
    </div>
  );
}

export default App;
