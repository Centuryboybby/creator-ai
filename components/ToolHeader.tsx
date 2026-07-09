type Props = {
  title: string;
  description: string;
};

export default function ToolHeader({
  title,
  description,
}: Props) {
  return (
    <div className="mb-10">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
        {title}
      </h1>

      <p className="mt-3 max-w-2xl text-lg text-gray-400">
        {description}
      </p>
    </div>
  );
}