const errorHandler = (err, res, req, next) => {
    return res.status(500).json({ msg: `something went wrong` })
}
module.exports = errorHandler