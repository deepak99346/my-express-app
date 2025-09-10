class ExpressError extends Error {
    constructor(status, message) {
        super(message);      // pass message to parent Error
        this.status = status;
    }
}

module.exports = ExpressError;
