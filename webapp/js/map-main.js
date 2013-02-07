var map, popup;

var layermap = {"#cb_layer_jarved":"ewis:KR_jarv_marts2011",
				"#cb_layer_joed":"KR_vooluvesi_aprill2011"};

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

var layers = [vooluvesi];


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


	var layername = "";
	for (var key in layermap) {
		if(layername.length>0){ layername += ",";}
		if($(key).is(':checked')){
			layername += layermap[key];
		}
	}

	popup.setLatLng(e.latlng);

	/*Check which tool is enabled*/
	var toolList = ["button_info_tool", "button_data_tool"];
	for (var i=0; i < toolList.length; i++){
		tool = toolList[i];
		var classList = document.getElementById(tool).className.split(/\s+/);
		for (var j = 0; j < classList.length; j++) {
			if (classList[j] != "pressed_down") continue;
		    switch(tool){
		    	case "button_data_tool":
		    		getRiverData(latlngStr, bbox, width, height, x, y, layername);
		    	break;
		    	case "button_info_tool":
					getFeatureInfo(latlngStr, bbox, width, height, x, y, layername);
				break;
		    }
		}
	}
}

function getRiverData(latlngStr, bbox, width, height, x, y, layername){
	var resturl = "rest/riverdd/layername="+layername+
                  		"/bbox="+bbox+
                  		"/height="+height+
                  		"/width="+width+
                  		"/x="+x+
                  		"/y="+y;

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
                  		"/bbox="+bbox+
                  		"/height="+height+
                  		"/width="+width+
                  		"/x="+x+
                  		"/y="+y;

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

$("#cb_layer_joed").change(function(){
    if($(this).is(':checked')){
        map.addLayer(vooluvesi);
    } else {
        map.removeLayer(vooluvesi);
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