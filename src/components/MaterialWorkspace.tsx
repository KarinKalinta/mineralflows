import registry from '../../etl/gmis/registry.json'

export interface MapCoverage {
  flowCount: number
  siteCount: number
  latestTradeYear: number | null
}

export interface MaterialWorkspaceProps {
  selectedId: string
  onSelect: (id: string) => void
  onOpenMap: () => void
  mapCoverage: Readonly<Record<string, MapCoverage>>
}

const materialKinds: Record<string, string> = {
  element: 'Element',
  alloy: 'Alloy',
  material_family: 'Material family',
}

const stageNames: Record<string, string> = {
  ore_and_concentrate: 'Ore and concentrate',
  primary_metal: 'Primary metal',
  refined_metal: 'Refined metal',
  unwrought_metal: 'Unwrought metal',
  unwrought_alloy: 'Unwrought alloy',
  semi_finished: 'Semi-finished',
  other_articles: 'Other articles',
}

function quantityText(basis: string): string {
  return basis === 'reported_net_weight_of_ore'
    ? 'Ore or concentrate mass'
    : 'Reported net weight'
}

export function MaterialWorkspace({
  selectedId,
  onSelect,
  onOpenMap,
  mapCoverage,
}: MaterialWorkspaceProps) {
  const selected = registry.materials.find((material) => material.id === selectedId) ?? registry.materials[0]
  if (!selected) return null
  const entries = registry.entries.filter((entry) => entry.metal === selected.id)
  const coverage = mapCoverage[selected.id]
  const hasMapData = !!coverage && (coverage.flowCount > 0 || coverage.siteCount > 0)

  return (
    <main id="materials" tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto bg-void px-4 py-6 text-ink sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="border-b border-line pb-5">
          <h2 className="font-display text-xl font-semibold">Materials</h2>
          <p className="mt-1 text-sm text-dim">
            Trade categories and data availability for the seven materials in scope.
          </p>
        </div>

        <div className="grid gap-8 py-6 md:grid-cols-[14rem_minmax(0,1fr)]">
          <nav aria-label="Materials" className="border-b border-line pb-4 md:border-r md:border-b-0 md:pr-5">
            <ul className="grid grid-cols-2 gap-1 sm:grid-cols-4 md:grid-cols-1">
              {registry.materials.map((material) => {
                const available = mapCoverage[material.id]
                const published = !!available && (available.flowCount > 0 || available.siteCount > 0)
                return (
                  <li key={material.id}>
                    <button
                      type="button"
                      aria-current={material.id === selected.id ? 'page' : undefined}
                      onClick={() => onSelect(material.id)}
                      className={`w-full border-l-2 px-3 py-2 text-left text-sm transition-colors hover:bg-surface-raised ${
                        material.id === selected.id
                          ? 'border-accent bg-surface text-ink'
                          : 'border-transparent text-dim'
                      }`}
                    >
                      <span className="block font-medium">{material.name}</span>
                      <span className="block text-xs text-muted">
                        {published ? 'Map data available' : 'No published map data'}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <section aria-labelledby="material-title" className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <h3 id="material-title" className="font-display text-2xl font-semibold">
                  {selected.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{materialKinds[selected.kind]}</p>
              </div>
              {hasMapData && (
                <button
                  type="button"
                  onClick={onOpenMap}
                  className="border border-line-strong px-3 py-1.5 text-sm text-ink hover:border-accent"
                >
                  Open map →
                </button>
              )}
            </div>

            <p className="max-w-3xl border-b border-line py-5 text-sm text-dim">{selected.scope_note}</p>

            <div className="grid gap-5 border-b border-line py-5 sm:grid-cols-2">
              <div>
                <h4 className="text-sm font-semibold">Published map</h4>
                {hasMapData ? (
                  <p className="mt-2 text-sm text-dim">
                    {coverage.flowCount} trade routes and {coverage.siteCount} sites
                    {coverage.latestTradeYear !== null ? `; latest trade year ${coverage.latestTradeYear}` : ''}.
                    These are the existing MineralFlows records.
                  </p>
                ) : (
                  <p className="mt-2 text-sm text-dim">No published map dataset for this material.</p>
                )}
              </div>
              <div>
                <h4 className="text-sm font-semibold">UN Comtrade ingestion</h4>
                <p className="mt-2 text-sm text-dim">
                  Codes configured for local retrieval. Retrieved observations are not published in this GUI.
                </p>
              </div>
            </div>

            <div className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold">HS 2022 trade categories</h4>
                <span className="text-xs text-muted">{entries.length} starter codes · valid from 2022</span>
              </div>
              <div className="mt-3 overflow-x-auto border-y border-line">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead className="text-xs text-muted">
                    <tr>
                      <th scope="col" className="py-2 pr-4 font-medium">Code</th>
                      <th scope="col" className="py-2 pr-4 font-medium">Stage</th>
                      <th scope="col" className="py-2 pr-4 font-medium">Category</th>
                      <th scope="col" className="py-2 font-medium">Weight basis</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map((entry) => (
                      <tr key={entry.hs_code} className="border-t border-line align-top">
                        <th scope="row" className="py-3 pr-4 font-mono text-xs font-medium text-ink">
                          {entry.hs_code}
                        </th>
                        <td className="py-3 pr-4 text-dim">{stageNames[entry.stage] ?? entry.stage}</td>
                        <td className="py-3 pr-4 text-dim">{entry.description}</td>
                        <td className="py-3 text-dim">{quantityText(entry.quantity_basis)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-muted">
                Weight is the reported commodity mass, not pure metal content. Different stages are not summed.
              </p>
              <a
                href={registry.source_url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-xs text-accent underline underline-offset-2 hover:text-ink"
              >
                WCO HS 2022 definitions ↗
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
