function Tourism() {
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
          <img src="/assets/images/ranch1.jpg" alt="Kwande LGA ranch tourist site, photo 1" />
          <img src="/assets/images/ranch2.jpg" alt="Kwande LGA ranch tourist site, photo 2" />
          <img src="/assets/images/ranch3.jpg" alt="Kwande LGA ranch tourist site, photo 3" />
          <img src="/assets/images/ranch4.jpg" alt="Kwande LGA ranch tourist site, photo 4" />
        </div>
      </section>

      <section className="appointees-back">
        <a className="btn" href="#home">Back to Home</a>
      </section>
    </main>
  );
}

export default Tourism;
