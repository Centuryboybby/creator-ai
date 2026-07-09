"use client";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  rows?: number;
};

export default function PremiumTextarea({
  value,
  onChange,
  placeholder,
  rows = 8,
}: Props) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="
w-full
rounded-2xl
border
border-white/10
bg-white/5
backdrop-blur-lg
p-5
text-gray-100
placeholder:text-gray-500
outline-none
transition-all
duration-300
focus:border-blue-400
focus:ring-2
focus:ring-blue-500/20
hover:border-white/20
"
    />
  );
}