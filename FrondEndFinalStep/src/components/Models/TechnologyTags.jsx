import React from "react";

function TechnologyTags({ selectedIds, technologies, onRemove }) {
    if (selectedIds.length === 0) return null;

    const selectedTechs = selectedIds.map((id) =>
        technologies.find((tech) => tech.id === id)
    ).filter(Boolean);

    return (
        <div className="flex flex-wrap gap-2 mt-3">
            {selectedTechs.map((tech) => (
                <div
                    key={tech.id}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium group transition-colors"
                    style={{
                        backgroundColor: "var(--primary-color--overlay)",
                        color: "var(--primary-color)",
                        border: `1px solid var(--primary-color)`,
                    }}
                >
                    <span>{tech.technologyName || tech.TechnologyName}</span>
                    <button
                        type="button"
                        onClick={() => onRemove(tech.id)}
                        className="ml-1 font-bold transition-colors hover:opacity-70"
                        style={{ color: "var(--primary-color)" }}
                        aria-label={`Remove ${tech.technologyName || tech.TechnologyName}`}
                    >
                        ×
                    </button>
                </div>
            ))}
        </div>
    );
}

export default TechnologyTags;
