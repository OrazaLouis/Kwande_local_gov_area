const markets = [
  'Adikpo',
  'Jato Aka/Aga',
  'Ichor',
  'Iyon',
  'Boom',
  'Ikyogen',
  'Agonogo',
  'Ajon',
  'Koti Mbaduku',
  'Koti Apera',
  'Adagi',
  'Ajio',
  'Ikyado',
  'Ahyundu',
  'Annune',
  'Achia',
  'Mayam',
];

function Markets() {
  return (
    <main>
      <section className="page-hero">
        <span className="hero-tag">KWANDE LGA COMMUNITY</span>
        <h2>Markets in Kwande</h2>
        <p>A selection of markets across Kwande Local Government Area.</p>
        <p>And many more.</p>
      </section>

      <section aria-label="Markets in Kwande">
        <div className="grid-2">
          {markets.map((market) => (
            <article className="card" key={market}>
              <h4>{market} Market</h4>
            </article>
          ))}
        </div>
      </section>

      <section className="appointees-back">
        <a className="btn" href="#home">Back to Home</a>
      </section>
    </main>
  );
}

export default Markets;
