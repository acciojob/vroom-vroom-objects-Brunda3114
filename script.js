// Complete the js code
class Car(make, model) {
	constructor(make, model)
	{
		this._make = make;
		this._model = model;
	}
	getMakeModel()
	{
		console.log(make+" "+model);
	}
}

clas SportsCar extends Car(make, model, topSpeed) {
	constructor(make, model, topSpeed)
	{
		this._make = make;
		this._model = model;
		this._topSpeed = topSpeed;
	}
	getTopSpeed()
	{
		return this._topSpeed;
	}
}

// Do not change the code below
window.Car = Car;
window.SportsCar = SportsCar;
