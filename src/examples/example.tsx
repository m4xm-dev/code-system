import { useState } from "react";

const Example = () => {
	const [checked, setChecked] = useState(false);

	const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const isChecked = event.target.checked;
		setChecked(isChecked);

		console.log(isChecked)
	};

	return (
		<div>
			<div className="flex flex-wrap gap-2">
				<div className="grow basis-52 bg-red-500">uno 1</div>
				<div className="grow basis-52 bg-red-500">dos 2</div>
				<div className="grow basis-52 bg-yellow-500">tres 3</div>
				<div className="grow basis-52 bg-blue-500">cuatro 4</div>
				<div className="grow basis-52 bg-orange-500">cinco 5</div>
			</div>
			<label htmlFor="asd" className="mt-4 inline-flex items-center gap-2">
				<input
					type="checkbox"
					name="jiji"
					id="asd"
					checked={checked}
					onChange={handleCheckboxChange}
				/>
				<span>{checked ? "Está checkeado" : "No está checkeado"}</span>
			</label>
		</div>
	);
};

export default Example