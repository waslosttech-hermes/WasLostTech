import { whitePaperMeta, whitePaperSections, type PaperBlock } from '../whitePaper'

type WhitePaperProps = {
  onOpenReader: () => void
}

function PaperBlocks({ blocks }: { blocks: PaperBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === 'p') {
          return (
            <p className="prose" key={index}>
              {block.text}
            </p>
          )
        }
        if (block.type === 'h3') {
          return <h4 key={index}>{block.text}</h4>
        }
        if (block.type === 'note') {
          return (
            <p className="paper-note" key={index}>
              {block.text}
            </p>
          )
        }
        if (block.type === 'ul' || block.type === 'ol') {
          const List = block.type
          return (
            <List className="legal-list prose" key={index}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </List>
          )
        }
        return (
          <div className="table-scroll" key={index}>
            <table className="data-table">
              <thead>
                <tr>
                  {block.table.headers.map((header) => (
                    <th scope="col" key={header}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.table.rows.map((row) => (
                  <tr key={row.join('|')}>
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th scope="row" key={cell}>
                          {cell}
                        </th>
                      ) : (
                        <td
                          className={/\d/.test(cell) ? 'mono' : undefined}
                          data-label={block.table.headers[cellIndex]}
                          key={`${cell}-${cellIndex}`}
                        >
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      })}
    </>
  )
}

export function WhitePaper({ onOpenReader }: WhitePaperProps) {
  return (
    <section className="section" id="white-paper" aria-labelledby="paper-title">
      <div className="wrap paper-layout">
        <div className="paper-intro">
          <p className="paper-kicker">{whitePaperMeta.kicker}</p>
          <h2 className="section-title" id="paper-title">
            Tokenized Paradise
          </h2>
          <p className="prose">
            {whitePaperMeta.title}. {whitePaperMeta.date}. The paper sets out the market, the
            three-layer flywheel, $LOST tokenomics, and the $100,000 seed that records the first
            deed.
          </p>
          <div>
            <button type="button" className="btn btn-secondary" onClick={onOpenReader}>
              Open the full White Paper
            </button>
          </div>
        </div>

        <div className="paper-chapters">
          <article>
            <h3>The gap</h3>
            <p className="prose">
              Real estate is the largest asset class on earth and still under 2% of on-chain RWA
              value. Nobody owns the destination layer.
            </p>
          </article>
          <article>
            <h3>The flywheel</h3>
            <p className="prose">
              Discover exotic locales. Book them. Own a piece through a dedicated SPV and $LOST.
            </p>
          </article>
          <article>
            <h3>The seed</h3>
            <p className="prose">
              100,000,000 $LOST at $0.001 raises $100,000, implying $1,000,000 FDV, and funds the
              first recorded deed.
            </p>
          </article>
          <article>
            <h3>The horizon</h3>
            <p className="prose">
              The 1,000-project database becomes the supply pipeline. The first Sanctuary becomes
              the deal every future property copies.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export function WhitePaperReader() {
  function jumpTo(id: string) {
    document.getElementById(`paper-${id}`)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="paper-reader-shell">
      <nav className="paper-nav" aria-label="White Paper sections">
        {whitePaperSections.map((section) => (
          <button key={section.id} type="button" onClick={() => jumpTo(section.id)}>
            {section.nav}
          </button>
        ))}
      </nav>

      <div className="paper-reader">
        <header className="paper-reader-head">
          <p className="paper-kicker">{whitePaperMeta.kicker}</p>
          <p className="paper-reader-title">{whitePaperMeta.title}</p>
          <p className="muted">
            {whitePaperMeta.date}. {whitePaperMeta.seed}.
          </p>
        </header>

        {whitePaperSections.map((section) => (
          <article id={`paper-${section.id}`} key={section.id}>
            <h3>{section.title}</h3>
            <PaperBlocks blocks={section.blocks} />
          </article>
        ))}
      </div>
    </div>
  )
}
