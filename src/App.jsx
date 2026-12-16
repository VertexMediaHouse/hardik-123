const specs = [
  { label: 'Battery', value: '58 h' },
  { label: 'Range, open water', value: '12 km' },
  { label: 'Weight', value: '312 g' },
]

export default function App() {
  return (
    <main className="hero">
      <p className="eyebrow">hardik 123</p>
      <h1>A handheld that still works on day eleven.</h1>
      <p className="lede">
        A 5 W VHF radio built for survey crews and trail teams: sealed to IP68,
        rebuildable in the field with a coin and a hex key, and audible over a
        running generator.
      </p>
      <div className="actions">
        <a className="btn btn-primary" href="#specs">See the full spec</a>
        <a className="btn btn-ghost" href="#dealers">Find a dealer</a>
      </div>
      <dl className="specs" id="specs">
        {specs.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </main>
  )
}
