import type { ItemType } from "../../App";
import Item from "./Item";

const PackingList = ({
  deleteItem,
  items,
  handleIsPacked,
}: {
  items: ItemType[];
  deleteItem: (id: number) => void;
  handleIsPacked: (id: number) => void;
}) => {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <Item
            key={item.id}
            item={item}
            deleteItem={deleteItem}
            handleIsPacked={handleIsPacked}
          />
        ))}
      </ul>
    </div>
  );
};

export default PackingList;
