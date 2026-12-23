export default function Footer() {
	return (
		<footer style={{ backgroundColor: 'rgb(250, 250, 250)' }}>
			<div className="container border-top mt-5">
				<div className="row  mt-5">
					<div className="col">
						<img src="media/images/logo.svg" style={{ width: '50%' }} />
						<p style={{fontSize: "14px"}} className="mt-3 text-muted">&copy; 2010 - 2024, Zerodha Broking Ltd.<br></br> All rights reserved.</p>
                        <div className="logo pb-4 border-bottom">
                            <a href=""><i style={{color: "black"}} class="fa-brands fa-x-twitter me-3 fs-5 tex-muted"></i></a>
                            <a href=""><i class="fa-brands fa-square-facebook text-muted me-3 fs-5"></i></a>
                            <a href=""><i class="fa-brands fa-instagram text-muted me-3 fs-5"></i></a>
                            <a href=""><i class="fa-brands fa-linkedin-in text-muted me- fs-53"></i></a>
                        </div>
                        <div className="logo pt-4">
                            <a href=""><i style={{color: "black"}} class="fa-brands fa-youtube text-muted me-3 fs-5"></i></a>
                            <a href=""><i class="fa-brands fa-whatsapp text-muted me-3 fs-5"></i></a>
                            <a href=""><i class="fa-brands fa-telegram text-muted me-3 fs-5"></i></a>
                            <a href=""><i class="fa-brands fa-linkedin-in text-muted me-3 fs-5"></i></a>
                        </div>
                        <img src="media/images/googlePlayBadge.svg" alt="Google Play Store" className="mt-4" style={{width: "38%"}}/>
                        <img src="media/images/appstoreBadge.svg" alt="Google Play Store" className="mt-4 ms-4" style={{width: "38%"}}/>
					</div>
					<div className="col ms-5 ps-5">
                        <p>Comapany</p>
                        <ul style={{listStyleType: "none", padding: "0"}}>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">About</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Products</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Pricing</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Referral programme</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Careers</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Zerodha.tech</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Press & media</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Zerodha cares (CSR)</a>
                            </li>
                        </ul>
					</div>
					<div className="col ms-5">
						<p>Support</p>
                        <ul style={{listStyleType: "none", padding: "0"}}>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Contact</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Support portal</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Z-Connect blog</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">List of charges</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Downloads & resources</a>
                            </li>
                        </ul>
					</div>
					<div className="col ms-5">
                        <p>Account</p>
                        <ul style={{listStyleType: "none", padding: "0"}}>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Open an account</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">Fund tranfer</a>
                            </li>
                            <li className="mb-3">
                                <a href="" style={{textDecoration: "none", color: "black"}} className="text-muted">60 day challenge</a>
                            </li>
                        </ul>
					</div>
				</div>
				<div className="mt-5 text-small text-muted" style={{ fontSize: '14px' }}>
					<p>
						Zerodha Broking Limited: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633
						CDSL/NSDL: Depository services through Zerodha Broking Limited – SEBI Registration no.:
						IN-DP-431-2019, CIN: U65929KA2018PLC116815, Registered Address: #153/154, 4th Cross, Dollars
						Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India.
						For any complaints pertaining to securities broking please write to <a href="">complaints@zerodha.com</a>, for
						DP related to <a href="">dp@zerodha.com</a>. Please ensure you carefully read the Risk Disclosure Document as
						prescribed by SEBI | ICF
					</p>

					<p>
						Procedure to file a complaint on <a href="">SEBI SCORES/SMARTODR:</a> Register on SCORES portal & SMARTODR.
						Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID.
						Benefits: Effective Communication, Speedy redressal of grievances
					</p>

					<p>
						Investments in securities market are subject to market risks; read all the related documents
						carefully before investing.
					</p>

					<p>
						"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with
						your stock brokers/depository participants. Receive information of your transactions directly
						from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of
						investors. KYC is one time exercise while dealing in securities markets - once KYC is done
						through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the
						same process again when you approach another intermediary." Dear Investor, if you are
						subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number
						and sign the IPO application form to authorize your bank to make payment in case of allotment.
						In case of non allotment the funds will remain in your bank account. As a business we don't give
						stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone
						claiming to be part of Zerodha and offering such services, please <a href="">create a ticket here.</a>
					</p>
				</div>
                <div className="links text-center mb-3 mt-4" style={{fontSize: "14px"}}>
                    <a href="" style={{textDecoration: "none", color: "black"}} className="mx-3 text-muted">NSE</a>
                    <a href="" style={{textDecoration: "none", color: "black"}} className="mx-3 text-muted">BSE</a>
                    <a href="" style={{textDecoration: "none", color: "black"}} className="mx-3 text-muted">MCX</a>
                    <a href="" style={{textDecoration: "none", color: "black"}} className="mx-3 text-muted">MSEI</a>
                    <a href="" style={{textDecoration: "none", color: "black"}} className="mx-3 text-muted">Terms & conditions</a>
                    <a href="" style={{textDecoration: "none", color: "black"}} className="mx-3 text-muted">Policies & procedures</a>
                    <a href="" style={{textDecoration: "none", color: "black"}} className="mx-3 text-muted">Privacy policy</a>
                </div>
			</div>
		</footer>
	);
}
