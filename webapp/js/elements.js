/*design elements and panels*/
$(function(){
	/*alguses peidetavad aknad*/
	$("#window-riverdd").hide();
	$("#window-wennerblom").hide();

	/*Lohistatavad aknad*/
	$( "#window-riverdd" ).draggable({ snap: true, handle: ".handler", containment: "#desktop", scroll: false});
	$( "#window-wennerblom" ).draggable({ snap: true, handle: ".handler", containment: "#desktop", scroll: false})
	.resizable({alsoResize: "#window-wennerblom .form"});

	$( "#window-map" ).draggable({snap: true, handle: ".handler", containment: "#desktop", scroll: false})
	.resizable({alsoResize: "#map"});
	$( "#map" ).resizable();

	/*Nupu alla vajutades stiili muutmine*/
	$(".module-button").click(function(){
		$(this).toggleClass("selected");
	});

	/*Moodulite nupud*/
    $("#bt_module_map").click(function(){
    	$("#window-map").toggle();
    });
    $("#bt_module_1").click(function(){
    	$("#window-riverdd").toggle();
    });

    $("#bt_module_2").click(function(){
    	$("#window-wennerblom").toggle();
    });

	/*------J6eproovi moodul------*/
	$("#bt_data_tool").click(function(){
		$(this).toggleClass("selected");
		if($("#map").css( 'cursor')=='crosshair')$("#map").css( 'cursor', 'default' );
		else $("#map").css( 'cursor', 'crosshair' );
	});

	$("#bt_submit").click(function(){
		var resturl = "rest/riverdd/calculate/inflow="+$("#window-riverdd input:checked").val()+
					"/mi="+$("#m_index").val()+
					"/width="+$("#width").val()+
					"/depth="+$("#depth").val();
		$.ajax({
			type: "GET",
			url: resturl,
			contentType:"application/json; charset=utf-8",
			dataType:"json",
			success: function(result) {
				$("#riverdd-result").text(result.distance + " m")
			}
		});
	});

	/*Wennerblomi moodul*/
	$("#bt_wb_calc").click(function(){
         $("#desktop").append()
	});

});
