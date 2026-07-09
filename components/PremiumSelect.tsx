"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
  options: string[];
};

export default function PremiumSelect({
  value,
  onChange,
  options,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
w-full
rounded-2xl
border
border-white/10
bg-white/5
backdrop-blur-lg
p-4
text-gray-100
outline-none
transition-all
duration-300
focus:border-blue-400
focus:ring-2
focus:ring-blue-500/20
hover:border-white/20
"
    >
      {options.map((option) => (
        <option
          key={option}
          value={option}
        >
          {option}
        </option>
      ))}
    </select>
  );
}