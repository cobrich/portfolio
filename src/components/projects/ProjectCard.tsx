import TechBadge from "./TechBadge";

interface Props {
    project: {
        name: string;
        label: string;
        description: string;
        stack: string[];
        github: string;
        status: string;
    };
}

export default function ProjectCard({ project }: Props) {
    return (
        <article
            className="
      group
      overflow-hidden
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900/50
      transition
      duration-300
      hover:-translate-y-1
      hover:border-blue-500/50
    "
        >
            <div className="h-52 bg-linear-to-br from-zinc-800 via-zinc-900 to-black" />

            <div className="p-8">
                <p className="text-sm font-medium text-blue-400">
                    {project.status}
                </p>

                <h3 className="mt-2 text-3xl font-bold text-white">
                    {project.name}
                </h3>

                <p className="mt-2 text-zinc-300">{project.label}</p>

                <p className="mt-6 leading-8 text-zinc-400">
                    {project.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                        <TechBadge key={item} text={item} />
                    ))}
                </div>

                <a
                    href={project.github}
                    target="_blank"
                    className="
          mt-10
          inline-flex
          font-semibold
          text-blue-400
          transition
          hover:text-blue-300
        "
                >
                    View Repository →
                </a>
            </div>
        </article>
    );
}
