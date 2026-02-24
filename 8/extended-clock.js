import Clock1  from "./clock.js";

class ExtendedClock extends Clock1 {
    constructor(op){
        super(op)
        let { precision = 100} = op
        this.precision = precision;
    }

    start() {
        this.render();
        this.timer = setInterval(() => this.render(), this.precision);
    }
}

let ms = new ExtendedClock({ template: 'h:m:s'});
ms.start();