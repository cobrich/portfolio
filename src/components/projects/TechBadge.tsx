interface Props {
    text: string;
}

export default function TechBadge({ text }: Props) {
    return (
        <span
            className="
      rounded-full
      border
      border-zinc-800
      bg-zinc-900
      px-3
      py-1.5
      text-xs
      font-medium
      text-zinc-300
      transition
      hover:border-blue-500
      hover:text-white
    "
        >
            {text}
        </span>
    );
}
