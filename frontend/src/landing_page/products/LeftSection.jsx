export default function LeftSection({
	imageURL,
	productName,
	productDescription,
	tryDemo,
	learnMore,
	googlePlay,
	appStore,
}) {
	return (
		<div className="container mt-5">
			<div className="row">
				<div className="col-6 p-5 pb-0">
					<a href="">
						<img src={imageURL} style={{ width: '110%', height: "imgHeight", objectFit: "contain"}} />
					</a>
				</div>
				<div className="col-6 mt-5 pt-5" style={{ paddingLeft: '160px' }}>
					<h1 className="fs-3 text-muted">{productName}</h1>
					<p style={{ fontSize: '18px', lineHeight: '1.8em' }} className="mt-4">
						{productDescription}
					</p>
					<div className="mt-4">
						<a href={tryDemo} style={{ textDecoration: 'none', fontWeight: "500" }}>
							Try demo <i class="fa-solid fa-arrow-right-long"></i>
						</a>
						<a href={learnMore} style={{ marginLeft: '100px', textDecoration: 'none', fontWeight: "500"}}>
							Learn more <i class="fa-solid fa-arrow-right-long"></i>
						</a>
					</div>
					<div className="mt-4">
						<a href={googlePlay}>
							<img src="media/images/googlePlayBadge.svg" />
						</a>
						<a href={appStore}>
							<img src="media/images/appstoreBadge.svg" style={{ marginLeft: '60px' }} />
						</a>
					</div>
				</div>
			</div>
		</div>
	);
}
