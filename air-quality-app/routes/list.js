var express = require('express');
var router = express.Router();
const fetch = require('node-fetch');
/* GET users listing. */


router.get('/', function(req, res, next) {

  var stations = []
  const request = async () => {
    const response = await fetch('https://territoire.emse.fr/applications/air-quality-control/station-info');
    const json = await response.json();
    for (const item of json){
      const response_sensor = await fetch('https://territoire.emse.fr/applications/air-quality-control/sensor-value?id='+item.station_id+'&last=1');
      const json_sensor = await response_sensor.json();
      for (const sensor of json_sensor){
        stations.push(new Station(sensor.station_id,sensor.geom,sensor.pm10,sensor.pm25,sensor.currenttime))
      }
    }
    var data = { stations: stations}
    res.render('list', {data: data})
  }
  request();

});

function Station(id,position,pm10,pm25,timestamp){
  this.id = id
  this.position = position
  this.pm10 = pm10
  this.pm25 = pm25
  this.timestamp = timestamp
}
module.exports = router;
