export default function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="p-3" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="" style={{ color: "white", textDecoration: "none" }}>
          Track Tickets
        </a>
      </div>
      <div className="row description">
        <div className="col-6 Search mb-5">
          <h2 className="" style={{fontWeight: "500", fontSize: "28px", lineHeight: "2.5rem"}}>
            Search for an answer or browse help topics to create a ticket
          </h2>
          <input placeholder="Eg. how do I activate F&O, why is my order rejected.." />
          <br></br>
          <a href="" style={{ color: "white" }}>
            Track account opening
          </a>
          &nbsp;&nbsp;&nbsp;&nbsp;
          <a href="" style={{ color: "white" }}>
            Track segment activation
          </a>
          &nbsp;&nbsp;&nbsp;&nbsp;
          <a href="" style={{ color: "white" }}>
            Intraday margins
          </a>
          &nbsp;&nbsp;&nbsp;&nbsp;
          <a href="" style={{ color: "white" }}>
            Kite user manual
          </a>
        </div>
        <div className="col-6 feature">
          <h2 className="fs-3">Featured</h2>
          <ol style={{lineHeight: "2.5rem"}}>
            <li>
              <a href="" style={{ color: "white" }}>
                Current Takeovers and Dealing - January 2024
              </a>
            </li>
            <li>
              <a href="" style={{ color: "white" }}>
                Latest Intraday leverages - MIS & CO
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
