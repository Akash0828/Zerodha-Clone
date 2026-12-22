import { Link } from "react-router-dom";
export default function NotFound() {
	return (
		<div className="container p-5 mt-5">
			<div className="row text-center">
				<h1 className="mt-5">404 Not Found</h1>
				<p className="mt-3 mb-4">
					Sorry, the page you are looking for does not exist.
				</p>
				<Link to="/">
					Go to HomePage
				</Link>
			</div>
		</div>
	);
}
