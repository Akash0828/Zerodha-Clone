export default function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1 style={{ fontWeight: "500", fontSize: "32px", color: "#424242" }}>
          The Zerodha Universe
        </h1>
        <p className="mt-4 fs-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-4 p-3 mt-5">
          <a href="" style={{ textDecoration: "none" }}>
            <img
              src="media/images/smallcaseLogo.png"
              style={{ height: "55px" }}
            />
            <p className="text-small text-muted mt-3">
              Thematic investment platform
            </p>
          </a>
        </div>
        <div className="col-4 p-3 mt-5">
          <a href="" style={{ textDecoration: "none" }}>
            <img src="media/images/streakLogo.png" style={{ height: "55px" }} />
            <p className="text-small text-muted mt-3">
              Thematic investment platform
            </p>
          </a>
        </div>
        <div className="col-4 p-3 mt-5">
          <a href="" style={{ textDecoration: "none" }}>
            <img
              src="media/images/sensibullLogo.svg"
              style={{ height: "53px" }}
            />
            <p className="text-small text-muted mt-3">
              Thematic investment platform
            </p>
          </a>
        </div>
        <div className="col-4 p-3 mt-5">
          <a href="" style={{ textDecoration: "none" }}>
            <img
              src="media/images/zerodhaFundhouse.png"
              style={{ height: "55px" }}
            />
            <p className="text-small text-muted mt-3">
              Thematic investment platform
            </p>
          </a>
        </div>
        <div className="col-4 p-3 mt-5">
          <a href="" style={{ textDecoration: "none" }}>
            <img
              src="media/images/goldenpiLogo.png"
              style={{ height: "55px" }}
            />
            <p className="text-small text-muted mt-3">
              Thematic investment platform
            </p>
          </a>
        </div>
        <div className="col-4 p-3 mt-5">
          <a href="" style={{ textDecoration: "none" }}>
            <img src="media/images/dittoLogo.png" style={{ height: "55px" }} />
            <p className="test-small text-muted mt-3">
              Thematic investment platform
            </p>
          </a>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5 mt-5"
          style={{ width: "20%", margin: "0 auto", fontWeight: "600" }}
        >
          Sign up Now
        </button>
      </div>
    </div>
  );
}
