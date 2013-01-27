var map, popup, layers;

var jarv = new L.TileLayer.WMS("http://ewis.servebeer.com/geoserver/ewis/wms", {
    layers: 'ewis:KR_jarv_marts2011',
    format: 'image/png',
    transparent: true
});

var vooluvesi = new L.TileLayer.WMS("http://ewis.servebeer.com/geoserver/ewis/wms", {
    layers: 'ewis:KR_vooluvesi_aprill2011',
    format: 'image/png',
    transparent: true
});

var cloudmadeUrl = 'http://{s}.tile.cloudmade.com/BC9A493B41014CAABB98F0471D759707/997/256/{z}/{x}/{y}.png',
    cloudmadeAttribution = 'Map data &copy; 2011 OpenStreetMap contributors, Imagery &copy; 2011 CloudMade',
    cloudmade = new L.TileLayer(cloudmadeUrl, {maxZoom: 20, attribution: cloudmadeAttribution});

var mapquestUrl = 'http://otile{s}.mqcdn.com/tiles/1.0.0/osm/{z}/{x}/{y}.png',
    mapquestAttribution = "",
    mapquest = new L.TileLayer(mapquestUrl, {maxZoom: 20, attribution: mapquestAttribution, subdomains: ['1','2','3','4']});

var baseLayers = {
    "CloudMade": cloudmade,
    "MapQuest": mapquest
};

var overlays = {
    "Jõed": vooluvesi,
    "Järved": jarv
};


map = new L.Map('map', {
    center: new L.LatLng(58.5, 25),
    zoom: 8,
    maxZoom: 15,
    layers: [mapquest, vooluvesi],
    zoomControl: true
});

L.control.layers(baseLayers, overlays).addTo(map);
map.addEventListener('click', onMapClick);

popup = new L.Popup({
    maxWidth: 400
});

function onMapClick(e) {
	var latlngStr = '(' + e.latlng.lat.toFixed(3) + ', ' + e.latlng.lng.toFixed(3) + ')';
	var bbox = map.getBounds()._southWest.lng+","+map.getBounds()._southWest.lat+","+map.getBounds()._northEast.lng+","+map.getBounds()._northEast.lat;
	var width = map.getSize().x;
	var height = map.getSize().y;
	var x = map.layerPointToContainerPoint(e.layerPoint).x;
	var y = map.layerPointToContainerPoint(e.layerPoint).y;

	if( $("#cb_layer_jarved").is(':checked') && $("#cb_layer_joed").is(':checked') ){
		var layername = 'ewis:KR_jarv_marts2011,ewis:KR_vooluvesi_aprill2011';
	} else if($("#cb_layer_joed").is(':checked')) {
		var layername = 'ewis:KR_vooluvesi_aprill2011';
	} else {
		var layername = 'ewis:KR_jarv_marts2011';
	}

//	var url = 'http://ewis.servebeer.com/geoserver/ewis/wms?service=WMS&version=1.1.0&request=GetFeatureInfo&layers='+layername+'&query_layers='+layername+'&styles=&bbox='+bbox+'&feature_count=1&height='+height+'&width='+width+'&format=image%2fpng&info_format=text%2fhtml&srs=epsg%3a4326&x='+x+'&y='+y;

	popup.setLatLng(e.latlng);

	var resturl = "rest/getfeatureinfo/layername="+layername+
                  		"/bbox="+bbox+
                  		"/height="+height+
                  		"/width="+width+
                  		"/x="+x+
                  		"/y="+y;

	$.ajax({
		type: "GET",
		url: resturl,
		contentType:"application/x-www-form-urlencoded; charset=utf-8",
        dataType:"json",
		success: function(result) {
			$.each(result, function(i, item){
				popup.setContent(item.nimi)
			})
			map.openPopup(popup);
		},
		error: function(x,st,er) {
				popup.setContent(x + "\n" + st + "\n" +  er + "\n" +resturl);
				map.openPopup(popup);
		}
	});

}

function highlightFeature(e) {
    var layer = e.target;

    layer.setStyle({
        weight: 5,
        color: '#666',
        dashArray: '',
        fillOpacity: 0.7
    });

    if (!L.Browser.ie && !L.Browser.opera) {
        layer.bringToFront();
    }
}

function resetHighlight(e) {
    geojson.resetStyle(e.target);
}

$("#cb_layer_joed").change(function(){
    if($(this).is(':checked')){
        map.addLayer(vooluvesi);
        layers.push(vooluvesi.layers)
    } else {
        map.removeLayer(vooluvesi);
        layers = $.grep( layers, function (item) { item = vooluvesi.layers })
    }
});

$("#cb_layer_jarved").change(function(){
    if($(this).is(':checked')){
        map.addLayer(jarv);
    } else {
        map.removeLayer(jarv);
    }
});

$("#cb_layer_cloud").change(function(){
    if($(this).is(':checked')){
        map.addLayer(cloudmade, true);
    } else {
        map.removeLayer(cloudmade);
    }
});

$("#cb_layer_mapquest").change(function(){
    if($(this).is(':checked')){
        map.addLayer(mapquest, true);
    } else {
        map.removeLayer(mapquest);
    }
});