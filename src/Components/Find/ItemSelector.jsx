export default function ItemSelector({ onSelect }) {
    return (
      <select
        onChange={(e) => onSelect(e.target.value)}
        className="
          w-full p-4 rounded-xl
          bg-[#111827] border border-white/10
          text-white
          
          focus:outline-none focus:ring-2 focus:ring-primary
        "
      >
        <option value="">Select lost item</option>
        <option value="phone">Phone</option>
        <option value="wallet">Wallet</option>
        <option value="keys">Keys</option>
      </select>
    );
  }