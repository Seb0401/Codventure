import ReactMarkdown from "react-markdown";

/** Renderiza el enunciado (markdown de los datos de contenido) con el tema del juego. */
export function Statement({ markdown }: { markdown: string }) {
  return (
    <div className="statement text-[0.95rem] leading-relaxed">
      <ReactMarkdown
        components={{
          h1: (p) => <h1 className="text-xl font-bold mt-5 mb-2 text-gold-bright" {...p} />,
          h2: (p) => <h2 className="text-lg font-bold mt-5 mb-2 text-gold-bright" {...p} />,
          h3: (p) => <h3 className="text-base font-semibold mt-4 mb-1.5 text-gold" {...p} />,
          p: (p) => <p className="my-2.5" {...p} />,
          ul: (p) => <ul className="my-2.5 list-disc pl-5 space-y-1" {...p} />,
          ol: (p) => <ol className="my-2.5 list-decimal pl-5 space-y-1" {...p} />,
          code: (p) => (
            <code
              className="rounded bg-black/40 border border-panel-border px-1 py-0.5 font-mono text-[0.85em] text-gold-bright"
              {...p}
            />
          ),
          pre: (p) => (
            <pre
              className="my-3 overflow-x-auto rounded-md bg-black/40 border border-panel-border p-3 [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0"
              {...p}
            />
          ),
          table: (p) => (
            <div className="my-3 overflow-x-auto">
              <table className="border-collapse text-sm" {...p} />
            </div>
          ),
          th: (p) => (
            <th className="border border-panel-border bg-panel px-3 py-1.5 text-left" {...p} />
          ),
          td: (p) => <td className="border border-panel-border px-3 py-1.5 align-top" {...p} />,
          blockquote: (p) => (
            <blockquote
              className="my-3 border-l-2 border-gold/50 bg-gold/5 pl-3 py-1.5 pr-2 rounded-r"
              {...p}
            />
          ),
          strong: (p) => <strong className="font-semibold text-foreground" {...p} />,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
