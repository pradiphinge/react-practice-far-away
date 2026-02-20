import type { ItemType } from "../../App";

const Item = ({
  handleIsPacked,
  item,
  deleteItem,
}: {
  deleteItem: (id: number) => void;
  handleIsPacked: (id: number) => void;
  item: ItemType;
}) => {
  return (
    <li>
      <input
        type="checkbox"
        onChange={() => handleIsPacked(item.id)}
        checked={item.isPacked}
      />

      <span
        className={["capitalize", item.isPacked ? "packed" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        {item.quantity} {item.description}
      </span>
      <button onClick={() => deleteItem(item.id)}>❌</button>
    </li>
  );
};

export default Item;
