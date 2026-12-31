import React from 'react';
import { useContext } from 'react';
import { RoomContext } from '../context.jsx';
import Title from '../components/Title';

// Get unique values
const getUnique = (items, value) => {
	return [...new Set(items.map((item) => item[value]))];
};

export default function RoomsFilter({ rooms }) {
	const context = useContext(RoomContext);
	const { handleChange, type, capacity, price, minPrice, maxPrice, minSize, maxSize, breakfast, pets } = context;

	//Get unique types
	let types = getUnique(rooms, 'type');
	//Add all
	types = ['all', ...types];
	//Map to JSX
	types = types.map((item) => {
		return (
			<option value={item} key={item}>
				{item[0].toUpperCase() + item.slice(1)}
			</option>
		);
	});

	let people = getUnique(rooms, 'capacity');
	people = people.map((item) => {
		return (
			<option key={item} value={item}>
				{item}
			</option>
		);
	});

	return (
		<section className="filter-container">
			<Title title="search rooms" />
			<form className="filter-form">
				{/*Select type */}
				<div className="form-group">
					<label htmlFor="type">Room Type</label>
					<select name="type" id="type" value={type} className="form-control" onChange={handleChange}>
						{types}
					</select>
				</div>

				{/*Guests */}
				<div className="form-group">
					<label htmlFor="capacity">Guests</label>
					<select
						name="capacity"
						id="capacity"
						value={capacity}
						className="form-control"
						onChange={handleChange}
					>
						{people}
					</select>
				</div>

				{/* Room Price */}
				<div className="form-group">
					<label htmlFor="price">Room price ${price}</label>
					<input
						type="range"
						name="price"
						min={minPrice}
						max={maxPrice}
						id="price"
						value={price}
						onChange={handleChange}
						className="form-control"
					/>
				</div>

				{/* Size */}
				<div className="form-group">
					<label htmlFor="minSize">Room Size</label>
					<div className="size-inputs">
						<input
							type="number"
							name="minSize"
							id="minSize"
							aria-label="Minimum room size"
							value={minSize}
							onChange={handleChange}
							className="size-input"
						/>
						<input
							type="number"
							name="maxSize"
							id="maxSize"
							aria-label="Maximum room size"
							value={maxSize}
							onChange={handleChange}
							className="size-input"
						/>
					</div>
				</div>

				{/* Extras */}
				<div className="form-group">
					<div className="single-extra">
						<input
							type="checkbox"
							name="breakfast"
							id="breakfast"
							checked={breakfast}
							onChange={handleChange}
						/>
						<label htmlFor="breakfast">Breakfast</label>
					</div>
					<div className="single-extra">
						<input type="checkbox" name="pets" id="pets" checked={pets} onChange={handleChange} />
						<label htmlFor="pets">Pets</label>
					</div>
				</div>
			</form>
		</section>
	);
}
