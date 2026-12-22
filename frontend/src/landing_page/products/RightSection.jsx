export default function RightSection({
	imageURL,
	productName,
	productDescription,
	learnMore,
}) {
    return (
        <div className="container mt-5">
			<div className="row">
				<div className="col-6" style={{paddingRight: "150px", paddingTop: "150px", paddingLeft: "40px"}}>
					<h1 className="fs-3 text-muted pt-5 mt-3">{productName}</h1>
					<p style={{ fontSize: '18px', lineHeight: '1.8em' }} className="mt-4">
						{productDescription}
					</p>
					<div className="mt-4">
						<a href={learnMore} style={{ textDecoration: 'none', fontWeight: "500"}} >
							Learn more <i class="fa-solid fa-arrow-right-long"></i>
						</a>
					</div>
				</div>
                <div className="col-6 p-5">
					<a href="">
						<img src={imageURL} style={{ width: '110%', height: "imgHeight", objectFit: "contain"}} className="mt-3 pt-3 ps-3"/>
					</a>
				</div>
			</div>
		</div>
    );
}