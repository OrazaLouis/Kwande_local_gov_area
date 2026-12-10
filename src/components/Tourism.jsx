function Tourism() {
  const imageBase = `${process.env.PUBLIC_URL}/assets/images`;

  return (
    <main>
      <section className="page-hero">
        <span className="hero-tag">EXPLORE KWANDE</span>
        <h2>Tourist Sites</h2>
        <p>
          Kwande LGA’s tourist sites are more than just destinations—they’re a journey
          through the heart of Benue and Nigeria’s heritage. Kwande LGA is a place
          where every corner tells a story and every sight captivates. From stunning
          natural wonders to rich cultural landmarks, this region offers an
          unforgettable journey for adventure, relaxation, and a deep dive into
          history. Explore Kwande LGA and let its beauty and heritage inspire you.
        </p>
      </section>

      <section aria-label="Ranch tourist site photos">
        <div className="tourist-gallery">
          <img src={`${imageBase}/ranch1.jpg`} alt="Ikyogen ranch landscape in Kwande LGA" loading="lazy" />
          <img src={`${imageBase}/ranch2.jpg`} alt="Ikyogen hills and surrounding landscape" loading="lazy" />
          <img src={`${imageBase}/ranch3.jpg`} alt="Ikyogen tourist destination in Kwande LGA" loading="lazy" />
          <img src={`${imageBase}/ranch4.jpg`} alt="Rock formation near Ikyogen" loading="lazy" />
        </div>
      </section>

      <section className="appointees-back">
        <a className="btn" href="#home">Back to Home</a>
      </section>
    </main>
  );
}

export default Tourism;
