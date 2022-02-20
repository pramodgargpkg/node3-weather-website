const request = require('postman-request')

const forecast = (latitude, longitude, callback) => {
    const url = 'http://api.weatherstack.com/current?access_key=96b39942ee8b771af3cc4f8a22d2f30c&query=' + latitude + ',' + longitude;
    request({ url, json: true }, (error, { body }) => {
        if (error) {
            callback('unable to connect weather service', undefined)
        } else if (body.error) {
            callback('unable to find location', undefined)
        } else {
            console.log(body.current)
            callback(undefined, "It is currently " + body.current.temperature + " feels like " + body.current.feelslike + " and humidity " + body.current.humidity)
        }
    })
}

module.exports = forecast