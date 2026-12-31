import React, { useContext } from 'react';
import { Link, useParams } from 'react-router';
import defaultBcg from '../images/room-1.jpeg';
import Banner from '../components/Banner';
import Loading from '../components/Loading';
import StyledHero from '../components/StyledHero';
import { RoomContext } from '../context.jsx';

export default function SingleRoom() {
	const { slug } = useParams();
	const { getRoom, loading } = useContext(RoomContext);
	const room = getRoom(slug);

	if (loading) {
		return <Loading />;
	}

	if (!room) {
		return (
			<div className="error">
				<h3>No such room could be found.</h3>
				<Link to="/rooms" className="btn-primary">
					Back to rooms
				</Link>
			</div>
		);
	}

	const { name, description, capacity, size, price, extras, breakfast, pets, images } = room;
	const [mainImg, ...detailImages] = images;

	return (
		<>
			<StyledHero $img={mainImg || defaultBcg}>
				<Banner title={`${name} room`}>
					<Link to="/rooms" className="btn-primary">
						Back to rooms
					</Link>
				</Banner>
			</StyledHero>
			<section className="single-room">
				<div className="single-room-images">
					{detailImages.map((image) => (
						<img key={image} src={image} alt={name} />
					))}
				</div>
				<div className="single-room-info">
					<article className="desc">
						<h3>Details</h3>
						<p>{description}</p>
					</article>
					<article className="info">
						<h3>Info</h3>
						<h6>Price: ${price}</h6>
						<h6>Size: {size} SQFT</h6>
						<h6>Max Capacity: {capacity} {capacity > 1 ? 'people' : 'person'}</h6>
						<h6>{pets ? 'Pets Allowed' : 'No pets allowed'}</h6>
						{breakfast && <h6>Free breakfast included</h6>}
					</article>
				</div>
			</section>
			<section className="room-extras">
				<h6>Extras</h6>
				<ul className="extras">
					{extras.map((item) => <li key={item}>- {item}</li>)}
				</ul>
			</section>
		</>
	);
}
