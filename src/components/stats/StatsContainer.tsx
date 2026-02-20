import type { ItemType } from "../../App";
import Stats from "./Stats";

const StatsContainer = ({ items }: { items: ItemType[] }) => {
  const packed = items.filter((item) => item.isPacked === true);
  const packedPercent =
    items.length > 0 ? Math.round((packed.length / items.length) * 100) : "";
  const stats =
    items.length > 0
      ? `You have ${items.length} items on your list, and you have already packed ${packed.length}  (${packedPercent}%)`
      : "Add items to packing list";

  return (
    <>
      <Stats stats={stats} />
    </>
  );
};

export default StatsContainer;
