var map, popup;

var crs = L.CRS.proj4js('EPSG:3301', '+proj=lcc +lat_1=59.33333333333334 +lat_2=58 +lat_0=57.51755393055556 ' +
    '+lon_0=24 +x_0=500000 +y_0=6375000 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs',
    new L.Transformation(1, -370753, -1, 6624811));

crs.scale = function(zoom) {
    return 1 / (951.531 / Math.pow(2, zoom));
};

var heitvesi = new L.TileLayer.WMS("http://ewis.servebeer.com/geoserver/ewis/wms", {
    layers: 'ewis:heitvesi',
    format: 'image/png',
    transparent: true
});

var jarv = new L.TileLayer.WMS("http://ewis.servebeer.com/geoserver/ewis/wms", {
    layers: 'ewis:kr_jarv_marts2011',
    format: 'image/png',
    transparent: true
});

var vooluvesi = new L.TileLayer.WMS("http://ewis.servebeer.com/geoserver/ewis/wms", {
    layers: 'ewis:vooluvesi',
    format: 'image/png',
    transparent: true
});

var corine = new L.TileLayer.WMS("http://ewis.servebeer.com/geoserver/ewis/wms", {
    layers: 'ewis:corine2006',
    format: 'image/png',
    transparent: true,
    maxZoom: 11
});

var subbasins = new L.TileLayer.WMS("http://ewis.servebeer.com/geoserver/ewis/wms", {
    layers: 'ewis:alamvalgalad_ktk',
    format: 'image/png',
    transparent: true
});

var basins = new L.TileLayer.WMS("http://ewis.servebeer.com/geoserver/ewis/wms", {
    layers: 'ewis:valgalad',
    format: 'image/png',
    transparent: true
});

var cloudmadeUrl = 'http://{s}.tile.cloudmade.com/BC9A493B41014CAABB98F0471D759707/997/256/{z}/{x}/{y}.png',
    cloudmadeAttribution = 'Map data &copy; 2011 OpenStreetMap contributors, Imagery &copy; 2011 CloudMade',
    cloudmade = new L.TileLayer(cloudmadeUrl, {maxZoom: 20, attribution: cloudmadeAttribution});

var mapquestUrl = 'http://otile{s}.mqcdn.com/tiles/1.0.0/osm/{z}/{x}/{y}.png',
    mapquestAttribution = "",
    mapquest = new L.TileLayer(mapquestUrl, {maxZoom: 20, attribution: mapquestAttribution, subdomains: ['1','2','3','4']});

var osm = new L.tileLayer('http://{s}.tile.osm.org/{z}/{x}/{y}.png');

var baseLayers = {
    "CloudMade": cloudmade,
    "OpenStreetMap": osm,
    "MapQuest": mapquest
};

var overlays = {
    "Corine": corine,
    "Valgalad": basins,
    "Alamvalgalad": subbasins,
    "Heitvesi": heitvesi,
    "Järved": jarv,
    "Jõed": vooluvesi
};

map = new L.Map('map', {
    crs: crs,
    center: new L.LatLng(58.5, 25),
    zoom: 2,
    maxZoom: 15,
//    minZoom: 8,
    layers: [vooluvesi],
    zoomControl: true
});

L.control.layers(baseLayers, overlays, {collapsed: false}).addTo(map);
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

	popup.setLatLng(e.latlng);

	/*Check which tool is enabled*/
	var toolList = ["bt_data_tool"];
	for (var i=0; i < toolList.length; i++){
		tool = toolList[i];
		var classList = document.getElementById(tool).className.split(/\s+/);
		for (var j = 0; j < classList.length; j++) {
			if (classList[j] != "selected") continue;
		    switch(tool){
		    	case "bt_data_tool":
		    		var layername = "ewis:vooluvesi";
		    		getRiverData(latlngStr, bbox, width, height, x, y, layername);
		    	break;
		    }
		}
	}
}

function getRiverData(latlngStr, bbox, width, height, x, y, layername){
    var resturl = "rest/riverdd/layername="+layername+
        "&bbox="+bbox+
        "&height="+height+
        "&width="+width+
        "&x="+x+
        "&y="+y;

    $.ajax({
        type: "GET",
        url: resturl,
        contentType:"application/json; charset=utf-8",
        dataType:"json",
        success: function(result) {
            $("#code").val(result.code);
            $("#name").val(result.name);
            $("#length").val(result.length);
            $("#width").val(result.width);
            $("#m_index").val(result.m_index);
        }
    });
}

function getFeatureInfo(latlngStr, bbox, width, height, x, y, layername){
	var resturl = "rest/getfeatureinfo/layername="+layername+
                  		"&bbox="+bbox+
                  		"&height="+height+
                  		"&width="+width+
                  		"&x="+x+
                  		"&y="+y;

	$.ajax({
		type: "GET",
		url: resturl,
		contentType:"application/json; charset=utf-8",
        dataType:"json",
		success: function(result) {
			popup.setContent(result[0].nimi);
			map.openPopup(popup);
		},
		error: function(x,st,er) {
				popup.setContent(x + "\n" + st + "\n" +  er + "\n" +resturl);
				map.openPopup(popup);
		}
	});
}