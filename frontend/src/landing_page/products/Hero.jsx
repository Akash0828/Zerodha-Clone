export default function Hero() {
    return (
        <div className="container pt-5 pb-5 border-bottom">
            <div className="row text-center p-5 text-muted" style={{lineHeight: "36px"}}>
                <h1 className="fs-3" style={{fontWeight: "500"}}>Zerodha Products</h1>
                <p style={{fontSize: "1.25rem", fontWeight: "400"}} className="mt-2">Sleek, modern, and intiutive trading platforms</p>
                <p style={{fontSize: "1rem", lineHeight: "1.8", fontWeight: "400", fontSize: "18px"}}>Check out our <a href="" style={{textDecoration: "none"}}>investments offerings <i class="fa-solid fa-arrow-right-long"></i></a></p>
            </div>
        </div>
    );
}